import Reveal from "@/components/Reveal";

/** 功能区标题：朱砂小标 + 衬线大标题 + 说明。 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}) {
  const alignClass =
    align === "center" ? "items-center text-center" : "items-start text-left";
  return (
    <Reveal className={`flex flex-col gap-3 ${alignClass}`}>
      <span className="flex items-center gap-2 text-sm font-medium tracking-[0.3em] text-cinnabar">
        <span className="h-px w-6 bg-bronze" aria-hidden="true" />
        {eyebrow}
        <span className="h-px w-6 bg-bronze" aria-hidden="true" />
      </span>
      <h2 className="font-serif text-3xl font-semibold leading-snug text-ink sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="max-w-2xl text-base leading-relaxed text-ink-soft">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
