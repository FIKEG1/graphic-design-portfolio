import { capabilities, software } from "../data/skills.ts"
import { Container } from "../components/Container.tsx"
import { SectionHeading } from "../components/SectionHeading.tsx"

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 border-y border-line bg-panel/40 py-20 md:py-28" aria-labelledby="skills-heading">
      <Container>
        <SectionHeading
          index="05"
          label="Capabilities"
          title="Tools and design skills."
          text="The software and capabilities listed here are the ones used for this practice. Proficiency is not shown as a score, because a bar chart would invent a measurement."
        />
        <h3 id="skills-heading" className="sr-only">
          Skills and software
        </h3>
        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h4 className="font-display text-[0.72rem] tracking-[0.18em] text-accent uppercase">Software</h4>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {software.map((tool) => (
                <li key={tool.name} className="grid gap-1 py-4 sm:grid-cols-5 sm:gap-6">
                  <p className="font-display text-lg font-medium tracking-[-0.02em] text-paper sm:col-span-2">
                    {tool.name}
                  </p>
                  <p className="text-sm leading-relaxed text-mute sm:col-span-3">{tool.note}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5">
            <h4 className="font-display text-[0.72rem] tracking-[0.18em] text-accent uppercase">Design capabilities</h4>
            <ul className="mt-4 grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2">
              {capabilities.map((skill, index) => (
                <li key={skill} className="bg-ink px-4 py-5">
                  <p className="font-display text-[0.65rem] tracking-[0.16em] text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <p className="mt-2 font-display text-base font-medium tracking-[-0.02em] text-paper">{skill}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  )
}
