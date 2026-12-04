import Link from "next/link";

/** 页脚：数据来源、声明、致谢与链接。文案均来自原仓库 README 核实的信息。 */
export default function SiteFooter() {
  return (
    <footer className="border-t border-paper-line bg-paper-deep/60">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-serif text-xl font-semibold">诗文</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              不变的只有星辰大海，诗和远方。
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              简洁轻量的古诗文阅读应用，支持 Android 5.0 及以上，免费开源。
            </p>
          </div>

          <div>
            <p className="text-sm font-medium tracking-[0.2em] text-ink">
              数据来源
            </p>
            <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-ink-soft">
              <li>诗文数据：ChinesePoetry（主站不可用时自动切换自建备用接口）</li>
              <li>作者头像：古文岛；每日一句：今日诗词</li>
              <li>译文、注解、赏析与 AI 问答：自建 AI 服务</li>
              <li>正文与海报字体：霞鹜新致宋；离线词典：应用内置词库</li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-medium tracking-[0.2em] text-ink">
              声明与致谢
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              本项目为个人学习性质的重写实现，与原版应用的作者及发布方无关；诗文内容版权归原作者与内容提供方所有，仅提供阅读工具，不作商业用途；AI
              生成的译文、注解、赏析仅供参考。
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              致谢原作者 @devilist01，以及 ChinesePoetry、古文岛、今日诗词与霞鹜新致宋作者
              lxgw。
            </p>
          </div>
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
