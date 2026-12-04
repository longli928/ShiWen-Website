import { NextResponse } from "next/server";
import { getLatestRelease } from "@/lib/github";

const CACHE_HEADERS = {
  "Cache-Control": "public, s-maxage=300, stale-while-revalidate=60",
};

/**
 * GET /api/releases
 * 返回最新正式版 Release 的规范化信息：
 * { tag, version, name, publishedAt, body, assets: [{ name, size, sizeMB, browser_download_url }] }
 * assets 仅保留 .apk 文件。
 *
 * 异常（均返回 JSON，不返回空白 500 页）：
 * - 无 Release：404 { error: { code: "NO_RELEASE", message } }
 * - 有 Release 但无 APK：404 { error: { code: "NO_APK", message } }
 * - 网络 / 上游错误：502 { error: { code: "UPSTREAM_ERROR", message } }
 */
export async function GET() {
  const result = await getLatestRelease();

  if (!result.ok) {
    return NextResponse.json(
      { error: { code: result.error.code, message: result.error.message } },
      { status: result.error.status, headers: CACHE_HEADERS },
    );
  }

  const d = result.data;
  return NextResponse.json(
    {
      tag: d.tag,
      version: d.version,
      name: d.name,
      publishedAt: d.publishedAt,
      body: d.body,
      assets: d.assets,
      htmlUrl: d.htmlUrl,
    },
    { headers: CACHE_HEADERS },
  );
}
