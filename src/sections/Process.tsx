import { processSteps } from "../data/process.ts"
import { Container } from "../components/Container.tsx"
import { SectionHeading } from "../components/SectionHeading.tsx"

export function Process() {
  return (
    <section id="process" className="scroll-mt-24 py-20 md:py-28" aria-labelledby="process-heading">
      <Container>
        <SectionHeading
          index="06"
          label="Process"
          title="From the brief to the files."
          text="A direct sequence. Each step exists to make the next decision clearer, and to keep the finished files useful."
        />
        <h3 id="process-heading" className="sr-only">
          Creative process
        </h3>
        <ol className="mt-12 grid gap-px border border-line bg-line md:grid-cols-2 xl:grid-cols-6">
          {processSteps.map((step) => (
            <li key={step.number} className="bg-ink p-5">
              <p className="font-display text-sm tracking-[0.16em] text-accent">{step.number}</p>
              <h4 className="mt-6 font-display text-2xl font-semibold tracking-[-0.03em] text-paper">{step.title}</h4>
              <p className="mt-3 text-sm leading-relaxed text-mute">{step.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
