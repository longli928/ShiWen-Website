"use client";

import { useEffect } from "react";
import { Button, ButtonLink } from "@/components/ui/button";

/** 全局错误边界：中文错误提示 + 重试。 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <span className="seal h-12 w-12 text-xl">诗</span>
      <h1 className="font-serif text-2xl font-semibold">页面加载失败</h1>
      <p className="max-w-md text-sm leading-relaxed text-ink-soft">
        出了一点小问题，请重试；如果一直失败，可以直接去 GitHub Release
        页下载最新版本。
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button onClick={reset}>重新加载</Button>
        <ButtonLink
          variant="outline"
          href="https://github.com/longli928/ShiWen/releases"
        >
          去 GitHub 查看
        </ButtonLink>
      </div>
    </div>
  );
}
