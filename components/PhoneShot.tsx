import Image from "next/image";
import { cn } from "@/lib/utils";

/** 真实应用截图：手机框样式展示。 */
export default function PhoneShot({
  src,
  alt,
  caption,
  className,
  priority = false,
}: {
  src: string;
  alt: string;
  caption: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <figure className={cn("mx-auto w-full max-w-[240px]", className)}>
      <div className="overflow-hidden rounded-[2rem] border border-ink/10 bg-ink shadow-[0_24px_48px_-16px_rgba(34,29,22,0.35)] ring-1 ring-black/5">
        <Image
          src={src}
          alt={alt}
          width={720}
          height={1600}
          sizes="(max-width: 640px) 70vw, 240px"
          priority={priority}
          className="h-auto w-full"
        />
      </div>
      <figcaption className="mt-3 text-center text-sm text-ink-soft">
        {caption}
      </figcaption>
    </figure>
  );
}
