import { useMemo, useState } from "react"
import { categories, projects } from "../data/projects.ts"
import { Container } from "../components/Container.tsx"
import { ProjectCard } from "../components/ProjectCard.tsx"
import { SectionHeading } from "../components/SectionHeading.tsx"

export function Portfolio() {
  const [active, setActive] = useState<(typeof categories)[number] | "All">("All")
  const visible = useMemo(
    () => (active === "All" ? projects : projects.filter((project) => project.category === active)),
    [active],
  )

  return (
    <section id="work" className="scroll-mt-24 bg-panel/40 py-20 md:py-28" aria-labelledby="work-heading">
      <Container>
        <SectionHeading
          index="03"
          label="Selected works"
          title="Original studies across visual disciplines."
          text="Each card opens a concept case study. These are clearly identified as self-initiated work and are not presented as client commissions."
        />
        <h3 id="work-heading" className="sr-only">
          Selected works
        </h3>
        <div className="mt-10 flex gap-2 overflow-x-auto pb-2" role="toolbar" aria-label="Filter projects by category">
          <FilterButton label="All" pressed={active === "All"} onClick={() => setActive("All")} />
          {categories.map((category) => (
            <FilterButton
              key={category}
              label={category}
              pressed={active === category}
              onClick={() => setActive(category)}
            />
          ))}
        </div>
        {visible.length === 0 ? (
          <p className="mt-10 text-mute">No studies in this category yet.</p>
        ) : (
          <div className="mt-8 grid gap-10 md:grid-cols-2">
            {visible.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={projects.findIndex((item) => item.slug === project.slug)}
                featured={active === "All" && project.slug === projects[0]?.slug}
              />
            ))}
          </div>
        )}
      </Container>
    </section>
  )
}

function FilterButton({
  label,
  pressed,
  onClick,
}: {
  label: string
  pressed: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`shrink-0 border px-3 py-2 font-display text-[0.68rem] tracking-[0.12em] uppercase transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
        pressed ? "border-accent text-accent" : "border-line text-mute hover:border-white/30 hover:text-paper"
      }`}
    >
      {label}
    </button>
  )
}
