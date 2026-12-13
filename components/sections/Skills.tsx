import { SkillWheel } from "@/components/skills/SkillWheel";
import type { Content } from "@/content/types";

export function Skills({ skills }: { skills: Content["skills"] }) {
  return (
    <section id="skills" className="container section">
      <h2 className="section-title">{skills.title}</h2>
      <SkillWheel skills={skills} />
    </section>
  );
}
