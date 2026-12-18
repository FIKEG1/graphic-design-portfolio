import { Link } from "react-router-dom"
import type { Project } from "../data/projects.ts"
import { PlaceholderFrame } from "./PlaceholderFrame.tsx"

type ProjectCardProps = {
  project: Project
  index: number
  featured?: boolean
}

export function ProjectCard({ project, index, featured = false }: ProjectCardProps) {
  const number = String(index + 1).padStart(2, "0")
  return (
    <article className={featured ? "md:col-span-2" : ""}>
      <Link
        to={`/work/${project.slug}`}
        className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <div className={`relative overflow-hidden border border-line ${featured ? "aspect-[16/10]" : "aspect-[4/5]"}`}>
          {project.image ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          ) : (
            <PlaceholderFrame
              kind={project.frame}
              label="Replace this plate with finished artwork."
              className="h-full w-full"
            />
          )}
        </div>
        <div className="mt-4 flex items-start justify-between gap-4">
          <div>
            <p className="font-display text-[0.68rem] tracking-[0.18em] text-mute uppercase">
              {number}
              <span className="mx-2 text-line">/</span>
              {project.category}
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.03em] text-paper transition-colors group-hover:text-accent">
              {project.title}
            </h3>
          </div>
          {project.placeholder ? (
            <span className="shrink-0 border border-line px-2 py-1 font-display text-[0.62rem] tracking-[0.14em] text-mute uppercase">
              Artwork pending
            </span>
          ) : (
            <span className="shrink-0 font-display text-[0.62rem] tracking-[0.14em] text-accent uppercase">
              {project.client}
            </span>
          )}
        </div>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-mute">{project.summary}</p>
      </Link>
    </article>
  )
}
