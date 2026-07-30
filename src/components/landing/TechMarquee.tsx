const stack = [
  "TypeScript",
  "Python",
  "n8n",
  "AWS",
  "PostgreSQL",
  "React",
  "Kubernetes",
  "LangGraph",
  "Snowflake",
  "Terraform",
];

function StackRow({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div
      aria-hidden={duplicate || undefined}
      className="flex items-center gap-14 font-display text-[clamp(20px,2.4vw,30px)] tracking-[-.02em] whitespace-nowrap text-fg-marquee"
    >
      {stack.map((tech) => (
        <span key={tech}>{tech}</span>
      ))}
    </div>
  );
}

export default function TechMarquee() {
  return (
    <section className="overflow-hidden border-y border-white/6 bg-surface-1">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-4 px-[clamp(20px,5vw,56px)] pt-[34px] pb-[18px]">
        <div className="text-[12.5px] tracking-[.2em] text-fg-meta uppercase">
          04 — Como construímos
        </div>
        <div className="text-[13.5px] text-fg-meta">
          A ferramenta vem depois do problema — e é escolhida para durar.
        </div>
      </div>
      <div className="relative pb-[34px]">
        <div className="flex w-max animate-[drift_34s_linear_infinite] gap-14 px-7">
          <StackRow />
          <StackRow duplicate />
        </div>
      </div>
    </section>
  );
}
