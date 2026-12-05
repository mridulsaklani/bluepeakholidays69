type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
}: Props) {
  const centered = align === "center";

  return (
    <div className={`max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className={`eyebrow ${light ? "eyebrow-light" : ""}`}>{eyebrow}</p>}

      <h2
        className={`mt-3.5 font-display font-extrabold text-[30px] sm:text-[40px] leading-[1.12] tracking-tight text-balance ${
          light ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-3.5 text-[15.5px] sm:text-[16.5px] leading-relaxed ${
            light ? "text-slate-200" : "text-ink-muted"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
