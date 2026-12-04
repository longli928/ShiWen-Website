"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import GithubIcon from "@/components/GithubIcon";

const NAV = [
  { href: "/#features", label: "功能" },
  { href: "/#screenshots", label: "截图" },
  { href: "/#poster", label: "海报" },
  { href: "/download", label: "下载" },
  { href: "/changelog", label: "更新日志" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-paper-line/80 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5" aria-label="诗文首页">
          <Image
            src="/app-icon.png"
            alt="诗文应用图标"
            width={36}
            height={36}
            className="rounded-lg"
          />
          <span className="font-serif text-2xl font-semibold tracking-wide text-ink">
            诗文
          </span>
          <span className="seal h-5 w-5 text-[11px]">诗</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="主导航">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[15px] text-ink-soft transition-colors hover:text-cinnabar"
            >
              {item.label}
            </Link>
          ))}
          <a
            href="https://github.com/longli928/ShiWen"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded-full border border-ink/15 px-3.5 py-1.5 text-sm text-ink transition-colors hover:border-bronze hover:text-bronze"
          >
            <GithubIcon className="h-4 w-4" />
            开源
          </a>
        </nav>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full text-ink hover:bg-ink/5 md:hidden"
          aria-label={open ? "关闭菜单" : "打开菜单"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <nav
          className="border-t border-paper-line bg-paper px-4 pb-4 pt-2 md:hidden"
          aria-label="移动端导航"
        >
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-3 text-base text-ink hover:bg-ink/5"
            >
              {item.label}
            </Link>
          ))}
          <a
            href="https://github.com/longli928/ShiWen"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 flex items-center gap-2 rounded-lg px-3 py-3 text-base text-ink hover:bg-ink/5"
          >
            <GithubIcon className="h-4 w-4" />
            GitHub 开源仓库
          </a>
        </nav>
      ) : null}
    </header>
  );
}
