"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, MoveHorizontal } from "lucide-react";
import PhoneShot from "@/components/PhoneShot";
import Reveal from "@/components/Reveal";

export type Shot = { src: string; alt: string; caption: string };

/** 真实应用截图：横向拖动轮播，支持触摸滑动、鼠标拖拽与左右按钮。 */
export default function ShotCarousel({ shots }: { shots: Shot[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({ down: false, startX: 0, startScroll: 0, moved: false });
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const updateEdges = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateEdges();
    window.addEventListener("resize", updateEdges);
    return () => window.removeEventListener("resize", updateEdges);
  }, [updateEdges]);

  const scrollBy = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.72, behavior: "smooth" });
  };

  return (
    <Reveal className="mt-10">
      <div className="mb-5 flex items-center justify-between gap-4">
        <p className="flex items-center gap-2 text-sm text-ink-faint">
          <MoveHorizontal className="h-4 w-4" aria-hidden="true" />
          左右拖动查看
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scrollBy(-1)}
            disabled={atStart}
            aria-label="上一张"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-paper-line bg-paper text-ink transition-colors hover:border-cinnabar hover:text-cinnabar disabled:opacity-30"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollBy(1)}
            disabled={atEnd}
            aria-label="下一张"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-paper-line bg-paper text-ink transition-colors hover:border-cinnabar hover:text-cinnabar disabled:opacity-30"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
      <div
        ref={trackRef}
        onScroll={updateEdges}
        onPointerDown={(e) => {
          const d = dragRef.current;
          d.down = true;
          d.moved = false;
          d.startX = e.clientX;
          d.startScroll = trackRef.current?.scrollLeft ?? 0;
          trackRef.current?.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const d = dragRef.current;
          const el = trackRef.current;
          if (!d.down || !el) return;
          const dx = e.clientX - d.startX;
          if (Math.abs(dx) > 4) d.moved = true;
          el.scrollLeft = d.startScroll - dx;
        }}
        onPointerUp={() => {
          dragRef.current.down = false;
        }}
        onPointerCancel={() => {
          dragRef.current.down = false;
        }}
        className="no-scrollbar -mx-4 flex cursor-grab snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 active:cursor-grabbing sm:-mx-6 sm:px-6"
      >
        {shots.map((shot) => (
          <div
            key={shot.src}
            className="w-[72%] shrink-0 snap-start sm:w-[46%] lg:w-[31%]"
          >
            <PhoneShot src={shot.src} alt={shot.alt} caption={shot.caption} />
          </div>
        ))}
      </div>
    </Reveal>
  );
}
