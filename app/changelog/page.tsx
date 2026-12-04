import type { Metadata } from "next";
import { AlertTriangle, Download, RefreshCw } from "lucide-react";
import { getReleases } from "@/lib/github";
import { formatDateZh } from "@/lib/format";
import { ButtonLink } from "@/components/ui/button";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "更新日志",
  description:
    "诗文的版本更新记录，自动读取 GitHub Releases，按发布时间倒序展示每个版本的更新说明与 APK 下载链接。",
  alternates: { canonical: "/changelog" },
};

export default async function ChangelogPage() {
  const result = await getReleases(30);

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
      <Reveal className="text-center">
        <p className="text-sm font-medium tracking-[0.3em] text-cinnabar">
          更 新 日 志
        </p>
        <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
          更新日志
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-ink-soft">
          每个版本的变化都记录在这里，数据自动读取 GitHub Releases。
        </p>
      </Reveal>

      <div className="mt-10">
        {!result.ok ? (
          <div className="mx-auto max-w-2xl rounded-2xl border border-paper-line bg-paper p-8 text-center shadow-sm">
            <AlertTriangle
              className="mx-auto h-10 w-10 text-cinnabar"
              aria-hidden="true"
            />
            <h2 className="mt-4 font-serif text-2xl font-semibold">
              {result.error.code === "NO_RELEASE"
                ? "暂未发布任何版本"
                : "获取更新日志失败"}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              {result.error.message}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <ButtonLink href="/changelog" variant="primary">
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
        ) : (
          <ol className="relative space-y-8 border-l-2 border-bronze/40 pl-6 sm:pl-8">
            {result.data.map((release, i) => (
              <li key={release.tag} className="relative">
                <span
                  className="absolute -left-[31px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-paper bg-cinnabar sm:-left-[39px]"
                  aria-hidden="true"
                />
                <Reveal delay={Math.min(i, 3) * 0.05}>
                  <div className="rounded-2xl border border-paper-line bg-paper p-6 shadow-sm">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h2 className="font-serif text-2xl font-semibold">
                        {release.tag}
                      </h2>
                      <span className="text-sm text-ink-faint">
                        {formatDateZh(release.publishedAt)}
                      </span>
                    </div>
                    {release.body ? (
                      <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-ink-soft">
                        {release.body}
                      </p>
                    ) : (
                      <p className="mt-3 text-sm text-ink-faint">
                        该版本未附更新说明。
                      </p>
                    )}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {release.assets.length === 0 ? (
                        <span className="text-sm text-ink-faint">
                          本版本未附 APK 安装包。
                        </span>
                      ) : (
                        release.assets.map((asset) => (
                          <a
                            key={asset.name}
                            href={asset.browser_download_url}
                            className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-3.5 py-1.5 text-sm transition-colors hover:border-cinnabar hover:text-cinnabar"
                          >
                            <Download
                              className="h-4 w-4"
                              aria-hidden="true"
                            />
                            {asset.name}（{asset.sizeMB} MB）
                          </a>
                        ))
                      )}
                      <a
                        href={release.htmlUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-bronze-soft px-3.5 py-1.5 text-sm text-bronze transition-colors hover:bg-bronze hover:text-white"
                      >
                        在 GitHub 查看
                      </a>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}
