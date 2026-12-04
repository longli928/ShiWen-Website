import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";

/** 404 页面：中文提示。 */
export default function NotFound() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <span className="seal h-12 w-12 text-xl">诗</span>
      <h1 className="font-serif text-2xl font-semibold">此页无诗</h1>
      <p className="max-w-md text-sm leading-relaxed text-ink-soft">
        你要找的页面不存在，可能是链接有误。
      </p>
      <ButtonLink href="/">回到首页</ButtonLink>
      <Link
        href="/download"
        className="text-sm text-ink-soft underline decoration-bronze underline-offset-4 hover:text-cinnabar"
      >
        或者去下载最新版本
      </Link>
    </div>
  );
}
