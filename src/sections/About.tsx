import { site } from "../data/site.ts"
import { Container } from "../components/Container.tsx"
import { PlaceholderFrame } from "../components/PlaceholderFrame.tsx"
import { SectionHeading } from "../components/SectionHeading.tsx"

const principles = [
  {
    title: "Biography",
    text: "I'm Fikadu, a graphic designer and creative visual designer. I care about turning an idea into a visual that is clear, considered, and memorable — through composition, type, color, and attention to detail.",
  },
  {
    title: "Philosophy",
    text: "A design should earn its form. I look for the clearest visual decision that still carries the message, then I refine the details until the piece feels finished.",
  },
  {
    title: "Interests",
    text: "Brand marks, social graphics, thumbnails, posters, photo manipulation, and marketing layouts. I enjoy the point where a composition finally holds together.",
  },
  {
    title: "Approach",
    text: "Understand the objective and the audience first. Explore directions, commit to a concept, design with intention, present the work in context, and deliver files that are ready to use.",
  },
  {
    title: "Goals",
    text: "To build a body of meaningful visual work, collaborate with people who care about quality, and take on freelance projects and roles where design helps an idea land.",
  },
]

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-20 md:py-28" aria-labelledby="about-heading">
      <Container>
        <SectionHeading
          index="02"
          label="About"
          title="Design with clarity, craft, and purpose."
          text={site.positioning}
        />
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <figure className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden border border-line bg-panel">
              {site.portrait ? (
                <img
                  src={site.portrait}
                  alt={`Portrait of ${site.name}`}
                  className="h-full w-full object-cover object-[50%_18%]"
                />
              ) : (
                <PlaceholderFrame
                  kind="photo"
                  label="Portrait not added yet. This frame is a placeholder, not a photograph."
                  className="h-full w-full"
                />
              )}
            </div>
            <figcaption className="mt-3 font-display text-[0.68rem] tracking-[0.16em] text-mute uppercase">
              {site.portrait ? site.name : "Portrait placeholder"}
            </figcaption>
          </figure>
          <div className="lg:col-span-7">
            <h3 id="about-heading" className="sr-only">
              About {site.name}
            </h3>
            <blockquote className="border-l border-accent pl-5 font-display text-2xl leading-snug font-medium tracking-[-0.03em] text-paper md:text-3xl">
              “{site.message}”
            </blockquote>
            <dl className="mt-10 divide-y divide-line border-y border-line">
              {principles.map((item) => (
                <div key={item.title} className="grid gap-2 py-5 sm:grid-cols-12 sm:gap-6">
                  <dt className="font-display text-[0.72rem] tracking-[0.16em] text-accent uppercase sm:col-span-3">
                    {item.title}
                  </dt>
                  <dd className="text-sm leading-relaxed text-mute sm:col-span-9">{item.text}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-sm text-paper">{site.availability}</p>
          </div>
        </div>
      </Container>
    </section>
  )
}
