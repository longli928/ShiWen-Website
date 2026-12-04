/** 全局加载态：中文提示。 */
export default function Loading() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <span className="seal h-12 w-12 animate-pulse text-xl">诗</span>
      <p className="text-base text-ink-soft">正在加载，请稍候……</p>
    </div>
  );
}
