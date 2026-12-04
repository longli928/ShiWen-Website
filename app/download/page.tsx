import type { Metadata } from "next";
import { AlertTriangle, Download, FileDown, RefreshCw, Zap } from "lucide-react";
import { getLatestRelease } from "@/lib/github";
import { formatDateTimeZh } from "@/lib/format";
import { ButtonLink } from "@/components/ui/button";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "下载",
  description:
    "下载诗文最新正式版 APK。版本号、发布时间、更新说明与文件大小均来自 GitHub 最新 Release，下载链接直达 GitHub。",
  alternates: { canonical: "/download" },
};

function ErrorPanel({
  title,
  message,
}: {
  title: string;
  message: string;
}) {
  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-paper-line bg-paper p-8 text-center shadow-sm">
      <AlertTriangle
        className="mx-auto h-10 w-10 text-cinnabar"
        aria-hidden="true"
      />
      <h2 className="mt-4 font-serif text-2xl font-semibold">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{message}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/download" variant="primary">
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          重新加载
        </ButtonLink>
        <ButtonLink
          href="https://github.com/longli928/ShiWen/releases"
          variant="outline"
          target="_blank"
          rel="noopener noreferrer"
        >
          去 GitHub 查看
        </ButtonLink>
      </div>
    </div>
  );
}

export default async function DownloadPage() {
  const result = await getLatestRelease();

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
      <Reveal className="text-center">
        <p className="text-sm font-medium tracking-[0.3em] text-cinnabar">
          下 载
        </p>
        <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
          下载诗文
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-ink-soft">
          最新正式版来自 GitHub Release，点击即下载 APK，无需注册。
        </p>
      </Reveal>

      <div className="mt-10">
        {!result.ok ? (
          <ErrorPanel
            title={
              result.error.code === "NO_RELEASE"
                ? "暂未发布正式版本"
                : result.error.code === "NO_APK"
                  ? "最新版本暂未附带 APK"
                  : "获取更新信息失败"
            }
            message={result.error.message}
          />
        ) : (
          <Reveal>
            <div className="rounded-2xl border border-paper-line bg-paper p-6 shadow-sm sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="flex items-center gap-2 text-sm text-ink-faint">
                    <span className="seal h-5 w-5 text-[11px]">诗</span>
                    最新正式版
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-semibold">
                    诗文 {result.data.tag}
                  </h2>
                  <p className="mt-1 text-sm text-ink-soft">
                    发布于 {formatDateTimeZh(result.data.publishedAt)}
                  </p>
                </div>
                <span className="rounded-full bg-bronze-soft px-3 py-1 text-sm font-medium text-bronze">
                  v{result.data.version}
                </span>
              </div>

              {result.data.body ? (
                <div className="mt-6 rounded-xl bg-paper-deep/60 p-4">
                  <p className="text-sm font-medium tracking-wide text-ink">
                    更新说明
                  </p>
                  <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-ink-soft">
                    {result.data.body}
                  </p>
                </div>
              ) : null}

              <div className="mt-6 space-y-3">
                {result.data.assets.map((asset) => (
                  <div
                    key={asset.name}
                    className="flex flex-col gap-3 rounded-xl border border-ink/10 px-4 py-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <FileDown
                        className="h-5 w-5 shrink-0 text-cinnabar"
                        aria-hidden="true"
                      />
                      <span className="min-w-0">
                        <span className="block truncate font-medium">
                          {asset.name}
                        </span>
                        <span className="block text-sm text-ink-faint">
                          {asset.sizeMB} MB
                        </span>
                      </span>
                    </span>
                    <span className="flex shrink-0 flex-wrap items-center justify-end gap-2">
                      <a
                        href={asset.browser_download_url}
                        className="flex items-center gap-1.5 rounded-full bg-cinnabar px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-cinnabar-deep"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        下载
                      </a>
                      <a
                        href={`https://cdn.gh-proxy.org/${asset.browser_download_url}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 rounded-full border border-bronze px-4 py-2 text-sm font-medium text-bronze transition-colors hover:bg-bronze-soft"
                      >
                        <Zap className="h-4 w-4" aria-hidden="true" />
                        国内加速
                      </a>
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid gap-3 rounded-xl bg-paper-deep/60 p-4 text-sm leading-relaxed text-ink-soft sm:grid-cols-3">
                <p>
                  <span className="block text-ink-faint">系统要求</span>
                  Android 5.0 及以上
                </p>
                <p>
                  <span className="block text-ink-faint">包名</span>
                  com.ShiWen
                </p>
                <p>
                  <span className="block text-ink-faint">许可证</span>
                  MIT 开源免费
                </p>
              </div>

              <p className="mt-4 text-center text-sm text-ink-faint">
                安装时如提示“未知来源”，请在系统设置中允许安装此 APK。
                也可以在{" "}
                <a
                  href={result.data.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-bronze underline-offset-4 hover:text-cinnabar"
                >
                  GitHub Release 页
                </a>
                查看该版本。
              </p>
            </div>
          </Reveal>
        )}
      </div>
    </div>
  );
}
