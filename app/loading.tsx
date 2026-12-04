import Image from "next/image";

/** 全局加载态：中文提示。 */
export default function Loading() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <Image
        src="/app-icon.png"
        alt="诗文"
        width={48}
        height={48}
        className="animate-pulse"
      />
      <p className="text-base text-ink-soft">正在加载，请稍候……</p>
    </div>
  );
}
