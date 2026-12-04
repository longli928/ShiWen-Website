/** 页脚：品牌简介、每日一句与链接。每日一句来自今日诗词接口，每小时刷新一次。 */

type Poem = { content: string; author: string; title: string };

const FALLBACK_POEM: Poem = {
  content: "床前明月光，疑是地上霜。",
  author: "李白",
  title: "静夜思",
};

async function getDailyPoem(): Promise<Poem> {
  try {
    const res = await fetch("https://v2.jinrishici.com/one.json", {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return FALLBACK_POEM;
    const json = await res.json();
    const data = json?.data;
    const content: unknown = data?.content;
    const author: unknown = data?.origin?.author;
    const title: unknown = data?.origin?.title;
    if (
      typeof content !== "string" ||
      typeof author !== "string" ||
      typeof title !== "string"
    ) {
      return FALLBACK_POEM;
    }
    return { content, author, title };
  } catch {
    return FALLBACK_POEM;
  }
}

export default async function SiteFooter() {
  const poem = await getDailyPoem();
  return (
    <footer className="border-t border-paper-line bg-paper-deep/60">
      <div className="mx-auto max-w-6xl px-4 py-12 text-center sm:px-6">
        <div className="text-left">
          <p className="font-serif text-xl font-semibold">诗文</p>
          <p className="mt-2 font-serif text-base leading-relaxed text-ink-soft">
            {poem.content}
          </p>
          <p className="mt-1 text-sm text-ink-faint">
            —— {poem.author} · {poem.title}
          </p>
        </div>

        <div className="mt-10 border-t border-paper-line pt-6 text-sm text-ink-faint">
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
        </div>
      </div>
    </footer>
  );
}
