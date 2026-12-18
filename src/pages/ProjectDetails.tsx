import { Link, useParams } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import { getProject, projects } from "../data/projects.ts"
import { Button } from "../components/Button.tsx"
import { Container } from "../components/Container.tsx"
import { PlaceholderFrame } from "../components/PlaceholderFrame.tsx"
import { Seo } from "../components/Seo.tsx"

export function ProjectDetails() {
  const { slug } = useParams()
  const project = slug ? getProject(slug) : undefined

  if (!project) {
    return (
      <main className="grid min-h-[70vh] place-items-center pt-24">
        <Seo title="Project not found — Fikadu" description="The requested project could not be found." />
        <Container className="text-center">
          <p className="font-display text-sm tracking-[0.18em] text-accent uppercase">404 / Not found</p>
          <h1 className="mt-5 font-display text-5xl font-bold tracking-[-0.04em] text-paper">
            That project does not exist.
          </h1>
          <div className="mt-8">
            <Button to="/#work">Back to selected work</Button>
          </div>
        </Container>
      </main>
    )
  }

  const index = projects.findIndex((item) => item.slug === project.slug)
  const nextProject = projects[(index + 1) % projects.length]

  return (
    <main className="pt-24">
      <Seo
        title={`${project.title} — Fikadu`}
        description={project.summary}
        path={`/work/${project.slug}`}
      />
      <Container className="py-12 md:py-16">
        <Link
          to="/#work"
          className="inline-flex items-center gap-2 font-display text-[0.68rem] tracking-[0.16em] text-mute uppercase transition-colors hover:text-accent"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          Selected work
        </Link>

        <header className="mt-10 grid gap-8 border-t border-line pt-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="font-display text-[0.72rem] tracking-[0.18em] text-accent uppercase">
              {String(index + 1).padStart(2, "0")} / {project.category}
            </p>
            <h1 className="mt-4 max-w-4xl font-display text-[clamp(3rem,8vw,7rem)] leading-[0.86] font-bold tracking-[-0.05em] text-paper uppercase">
              {project.title}
            </h1>
          </div>
          <div className="lg:col-span-3 lg:col-start-10 lg:self-end">
            <p className="font-display text-[0.68rem] tracking-[0.16em] text-mute uppercase">Status</p>
            <p className="mt-2 text-sm text-paper">
              {project.placeholder ? "Artwork pending / Concept slot" : "Published project"}
            </p>
            {project.year ? (
              <>
                <p className="mt-5 font-display text-[0.68rem] tracking-[0.16em] text-mute uppercase">Year</p>
                <p className="mt-2 text-sm text-paper">{project.year}</p>
              </>
            ) : null}
          </div>
        </header>

        <figure className="mt-12">
          {project.image ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              className="aspect-[16/10] w-full border border-line object-cover"
            />
          ) : (
            <PlaceholderFrame
              kind={project.frame}
              label="This is an honest project placeholder. Replace it only with original finished artwork."
              className="aspect-[16/10]"
            />
          )}
          <figcaption className="mt-3 font-display text-[0.68rem] tracking-[0.16em] text-mute uppercase">
            {project.placeholder ? "Artwork pending — reserved study" : project.client}
          </figcaption>
        </figure>

        <div className="mt-14 grid gap-10 border-t border-line pt-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-display text-[0.72rem] tracking-[0.18em] text-accent uppercase">Project brief</p>
            <p className="mt-5 max-w-2xl text-xl leading-relaxed text-paper">
              {project.placeholder ? project.summary : project.description}
            </p>
          </div>
          <dl className="divide-y divide-line border-y border-line lg:col-span-5">
            <Detail label="Objective" value={project.objective || "To be defined with the original brief."} />
            <Detail label="Design concept" value={project.concept || "Concept statement pending."} />
            <Detail
              label="Typography"
              value={project.typography.length ? project.typography.join(", ") : "To be documented."}
            />
            <Detail label="Tools" value={project.tools.length ? project.tools.join(", ") : "To be documented."} />
          </dl>
        </div>

        {project.palette.length > 0 ? (
          <section className="mt-14 border-t border-line pt-8" aria-labelledby="palette-heading">
            <h2 id="palette-heading" className="font-display text-[0.72rem] tracking-[0.18em] text-accent uppercase">
              Color palette
            </h2>
            <div className="mt-5 grid grid-cols-2 gap-px bg-line sm:grid-cols-4">
              {project.palette.map((color) => (
                <div key={color.hex} className="bg-ink p-4">
                  <div className="aspect-[4/3] border border-line" style={{ backgroundColor: color.hex }} />
                  <p className="mt-3 font-display text-sm text-paper">{color.name}</p>
                  <p className="mt-1 text-xs text-mute">{color.hex}</p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {project.gallery.length > 0 ? (
          <section className="mt-14 border-t border-line pt-8" aria-labelledby="gallery-heading">
            <h2 id="gallery-heading" className="font-display text-[0.72rem] tracking-[0.18em] text-accent uppercase">
              Presentation
            </h2>
            <div className="mt-5 grid gap-6 md:grid-cols-2">
              {project.gallery.map((image) => (
                <img
                  key={image.src}
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full border border-line object-cover"
                />
              ))}
            </div>
          </section>
        ) : null}

        <nav className="mt-16 flex justify-between border-t border-line pt-8" aria-label="Project navigation">
          <Link to="/#work" className="text-sm text-mute hover:text-paper">
            All projects
          </Link>
          <Link
            to={`/work/${nextProject.slug}`}
            className="text-sm text-accent hover:text-paper"
          >
            Next / {nextProject.title}
          </Link>
        </nav>
      </Container>
    </main>
  )
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-2 py-5 sm:grid-cols-12">
      <dt className="font-display text-[0.68rem] tracking-[0.16em] text-mute uppercase sm:col-span-4">
        {label}
      </dt>
      <dd className="text-sm leading-relaxed text-paper sm:col-span-8">{value}</dd>
    </div>
  )
}
