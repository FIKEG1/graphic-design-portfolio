import { motion, useReducedMotion } from "framer-motion"
import { focusAreas, site } from "../data/site.ts"
import { Button } from "../components/Button.tsx"
import { Container } from "../components/Container.tsx"

export function Hero() {
  const reduce = useReducedMotion()

  return (
    <section className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28" aria-labelledby="hero-heading">
      <div className="studio-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <Container className="relative grid items-end gap-14 lg:grid-cols-12">
        <motion.div
          className="lg:col-span-7"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="flex items-center gap-3 font-display text-[0.72rem] tracking-[0.2em] text-mute uppercase">
            <span className="h-2 w-2 bg-accent" aria-hidden="true" />
            {site.role}
          </p>
          <h1
            id="hero-heading"
            className="mt-6 font-display text-[clamp(3.1rem,8.4vw,7.4rem)] leading-[0.86] font-bold tracking-[-0.045em] text-paper uppercase"
          >
            {site.headline.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-mute md:text-lg">{site.intro}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#work">Explore my work</Button>
            <Button href="#contact" variant="secondary">
              Contact me
            </Button>
          </div>
        </motion.div>

        <motion.div
          className="lg:col-span-5"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <BrandPlate />
        </motion.div>
      </Container>
      <Container className="relative mt-16 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4">
        {focusAreas.map((area, index) => (
          <div key={area} className="bg-ink px-4 py-5">
            <p className="font-display text-[0.65rem] tracking-[0.16em] text-accent">
              {String(index + 1).padStart(2, "0")}
            </p>
            <p className="mt-2 font-display text-sm tracking-wide text-paper uppercase">{area}</p>
          </div>
        ))}
      </Container>
    </section>
  )
}

function BrandPlate() {
  return (
    <figure className="relative border border-line bg-panel">
      <span className="absolute top-3 left-3 h-3 w-3 border-t border-l border-accent" aria-hidden="true" />
      <span className="absolute top-3 right-3 h-3 w-3 border-t border-r border-accent" aria-hidden="true" />
      <span className="absolute bottom-3 left-3 h-3 w-3 border-b border-l border-accent" aria-hidden="true" />
      <span className="absolute right-3 bottom-3 h-3 w-3 border-r border-b border-accent" aria-hidden="true" />
      <div className="px-7 py-8 sm:px-9 sm:py-10">
        <div className="flex items-start justify-between">
          <p className="font-display text-[0.68rem] tracking-[0.2em] text-accent uppercase">Site identity</p>
          <p className="font-display text-[0.68rem] tracking-[0.2em] text-mute">01</p>
        </div>
        {site.portrait ? (
          <img
            src={site.portrait}
            alt={`${site.name}, graphic designer`}
            className="mt-8 aspect-[16/11] w-full object-cover object-[50%_20%]"
          />
        ) : (
          <p className="mt-10 font-display text-6xl leading-none font-bold tracking-[-0.05em] text-paper sm:text-7xl">
            F
          </p>
        )}
        <p className="mt-6 font-display text-xl leading-tight font-semibold tracking-[-0.03em] text-paper uppercase">
          Ideas
          <br />
          into form.
        </p>
        <p className="mt-4 max-w-xs text-sm leading-relaxed text-mute">{site.message}</p>
        <div className="mt-8 flex gap-3" aria-label="Brand colors">
          <Swatch color="#101010" name="Ink" bordered />
          <Swatch color="#1C1C1C" name="Panel" bordered />
          <Swatch color="#FFFFFF" name="Paper" />
          <Swatch color="#FFD166" name="Accent" />
        </div>
        <figcaption className="mt-8 border-t border-line pt-4 font-display text-[0.68rem] tracking-[0.16em] text-mute uppercase">
          {site.wordmark} — personal mark, not a client project
        </figcaption>
      </div>
    </figure>
  )
}

function Swatch({ color, name, bordered = false }: { color: string; name: string; bordered?: boolean }) {
  return (
    <span className="flex flex-col gap-2">
      <span
        className={`h-8 w-8 ${bordered ? "border border-line" : ""}`}
        style={{ backgroundColor: color }}
      />
      <span className="sr-only">{name}</span>
    </span>
  )
}
