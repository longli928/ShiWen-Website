/**
 * GitHub Releases 数据封装（lib/github.ts）
 *
 * 数据源：https://api.github.com/repos/longli928/ShiWen/releases
 * - 仅读取公开仓库的 Release 信息，不写任何数据。
 * - 服务端内存缓存 5 分钟，避免每次请求都打 GitHub API。
 * - 可选环境变量 GITHUB_TOKEN：不填也能工作（公开仓库），填了可提高限流额度。
 *   切勿把 token 写进代码或提交到仓库。
 */

export interface ReleaseAsset {
  name: string;
  size: number;
  sizeMB: string;
  browser_download_url: string;
}

export interface ReleaseInfo {
  tag: string;
  /** 去掉 v 前缀的版本号，如 1.1.3 */
  version: string;
  name: string;
  publishedAt: string | null;
  body: string;
  /** 仅保留 .apk 结尾的文件 */
  assets: ReleaseAsset[];
  htmlUrl: string;
}

export type ReleaseErrorCode = "NO_RELEASE" | "NO_APK" | "UPSTREAM_ERROR";

export interface ReleaseError {
  code: ReleaseErrorCode;
  message: string;
  /** 建议返回给客户端的 HTTP 状态码 */
  status: number;
}

export type ReleaseResult =
  | { ok: true; data: ReleaseInfo }
  | { ok: false; error: ReleaseError };

export type ReleasesResult =
  | { ok: true; data: ReleaseInfo[] }
  | { ok: false; error: ReleaseError };

const REPO = "longli928/ShiWen";
const API_BASE = `https://api.github.com/repos/${REPO}/releases`;
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 分钟

interface CacheEntry<T> {
  data: T;
  expiresAt: number;
}

const cache = new Map<string, CacheEntry<unknown>>();

function getCached<T>(key: string): T | null {
  const entry = cache.get(key) as CacheEntry<T> | undefined;
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    cache.delete(key);
    return null;
  }
  return entry.data;
}

function setCached<T>(key: string, data: T): void {
  cache.set(key, { data, expiresAt: Date.now() + CACHE_TTL_MS });
}

function githubHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "ShiWen-Website",
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}

function formatSizeMB(bytes: number): string {
  return (bytes / 1024 / 1024).toFixed(1);
}

function normalizeRelease(raw: {
  tag_name?: string;
  name?: string | null;
  published_at?: string | null;
  body?: string | null;
  html_url?: string;
  assets?: Array<{
    name?: string;
    size?: number;
    browser_download_url?: string;
  }>;
}): ReleaseInfo {
  const tag = raw.tag_name ?? "";
  const assets = (raw.assets ?? [])
    .filter(
      (a): a is { name: string; size: number; browser_download_url: string } =>
        typeof a.name === "string" &&
        a.name.toLowerCase().endsWith(".apk") &&
        typeof a.size === "number" &&
        typeof a.browser_download_url === "string",
    )
    .map((a) => ({
      name: a.name,
      size: a.size,
      sizeMB: formatSizeMB(a.size),
      browser_download_url: a.browser_download_url,
    }));
  return {
    tag,
    version: tag.replace(/^v/i, ""),
    name: raw.name ?? tag,
    publishedAt: raw.published_at ?? null,
    body: raw.body ?? "",
    assets,
    htmlUrl: raw.html_url ?? `https://github.com/${REPO}/releases/tag/${tag}`,
  };
}

const UPSTREAM_ERROR: ReleaseError = {
  code: "UPSTREAM_ERROR",
  message: "获取更新信息失败，请稍后重试。",
  status: 502,
};

/** 请求 GitHub API，统一处理网络异常与非 200 响应。 */
async function fetchGitHub(
  url: string,
): Promise<{ ok: true; json: unknown } | { ok: false; status: number }> {
  let res: Response;
  try {
    res = await fetch(url, { headers: githubHeaders(), cache: "no-store" });
  } catch {
    return { ok: false, status: 0 };
  }
  if (!res.ok) return { ok: false, status: res.status };
  return { ok: true, json: await res.json() };
}

/** 获取最新正式版 Release（对应 GET /api/releases）。 */
export async function getLatestRelease(): Promise<ReleaseResult> {
  const cached = getCached<ReleaseResult>("latest");
  if (cached) return cached;

  const res = await fetchGitHub(`${API_BASE}/latest`);
  let result: ReleaseResult;
  if (!res.ok) {
    result =
      res.status === 404
        ? {
            ok: false,
            error: {
              code: "NO_RELEASE",
              message: "暂未发布正式版本，请稍后再来查看。",
              status: 404,
            },
          }
        : { ok: false, error: UPSTREAM_ERROR };
  } else {
    const release = normalizeRelease(res.json as Parameters<typeof normalizeRelease>[0]);
    result =
      release.assets.length === 0
        ? {
            ok: false,
            error: {
              code: "NO_APK",
              message: "最新版本暂未附带 APK 安装包，请稍后再来查看。",
              status: 404,
            },
          }
        : { ok: true, data: release };
  }

  // 只缓存成功结果与“无 Release / 无 APK”这类稳定状态；上游错误不缓存，便于快速恢复。
  if (result.ok || result.error.code !== "UPSTREAM_ERROR") {
    setCached("latest", result);
  }
  return result;
}

/** 获取 Release 列表（供更新日志页使用），按发布时间倒序。 */
export async function getReleases(perPage = 30): Promise<ReleasesResult> {
  const key = `list:${perPage}`;
  const cached = getCached<ReleasesResult>(key);
  if (cached) return cached;

  const res = await fetchGitHub(`${API_BASE}?per_page=${perPage}`);
  let result: ReleasesResult;
  if (!res.ok) {
    result =
      res.status === 404
        ? {
            ok: false,
            error: {
              code: "NO_RELEASE",
              message: "暂未发布任何版本。",
              status: 404,
            },
          }
        : { ok: false, error: UPSTREAM_ERROR };
  } else {
    const list = (res.json as unknown[]).map((item) =>
      normalizeRelease(item as Parameters<typeof normalizeRelease>[0]),
    );
    result =
      list.length === 0
        ? {
            ok: false,
            error: {
              code: "NO_RELEASE",
              message: "暂未发布任何版本。",
              status: 404,
            },
          }
        : { ok: true, data: list };
  }

  if (result.ok || result.error.code !== "UPSTREAM_ERROR") {
    setCached(key, result);
  }
  return result;
}
