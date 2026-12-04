import Link from "next/link";

/** 页脚：品牌简介与链接。 */
export default function SiteFooter() {
  return (
    <footer className="border-t border-paper-line bg-paper-deep/60">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div>
          <p className="font-serif text-xl font-semibold">诗文</p>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            不变的只有星辰大海，诗和远方。
          </p>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            简洁轻量的古诗文阅读应用，支持 Android 5.0 及以上，免费开源。
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-paper-line pt-6 text-sm text-ink-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 longli928 · MIT 许可证 ·{" "}
            <a
              href="https://github.com/longli928/ShiWen"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-bronze underline-offset-4 hover:text-cinnabar"
            >
              GitHub 仓库
            </a>
          </p>
          <nav className="flex gap-5" aria-label="页脚导航">
            <Link href="/" className="hover:text-cinnabar">
              首页
            </Link>
            <Link href="/download" className="hover:text-cinnabar">
              下载
            </Link>
            <Link href="/changelog" className="hover:text-cinnabar">
              更新日志
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
