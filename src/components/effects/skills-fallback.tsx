import { skills } from "@/content/skills";

/** Static ring of core skills used when the 3D sphere can't render. */
export function SkillsFallback() {
  const core = skills.filter((s) => s.featured).slice(0, 14);

  return (
    <div
      className="absolute inset-0 flex items-center justify-center p-6"
      aria-hidden="true"
    >
      <div className="relative flex size-full items-center justify-center">
        <div className="absolute size-3/4 rounded-full border border-term-green/20" />
        <div className="absolute size-1/2 rounded-full border border-term-cyan/20" />

        {core.map((skill, i) => {
          const angle = (i / core.length) * Math.PI * 2;
          const radius = 38;
          return (
            <span
              key={skill.name}
              className="absolute whitespace-nowrap font-mono text-[11px] text-term-green/80"
              style={{
                left: `${50 + Math.cos(angle) * radius}%`,
                top: `${50 + Math.sin(angle) * radius}%`,
                transform: "translate(-50%, -50%)",
              }}
            >
              {skill.name}
            </span>
          );
        })}

        <span className="font-mono text-xs uppercase tracking-widest text-term-cyan">
          core stack
        </span>
      </div>
    </div>
  );
}
