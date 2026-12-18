import { services } from "../data/services.ts"
import { Container } from "../components/Container.tsx"
import { SectionHeading } from "../components/SectionHeading.tsx"

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 py-20 md:py-28" aria-labelledby="services-heading">
      <Container>
        <SectionHeading
          index="04"
          label="Services"
          title="What I can design."
          text="Practical graphic design for identity, content, and promotion. Each service is a way to turn a message into a visual that people can understand quickly."
        />
        <h3 id="services-heading" className="sr-only">
          Services
        </h3>
        <ul className="mt-10 border-t border-line">
          {services.map((service) => (
            <li
              key={service.number}
              className="grid gap-3 border-b border-line py-6 transition-colors hover:bg-panel/60 md:grid-cols-12 md:items-baseline md:gap-6 md:px-4"
            >
              <p className="font-display text-sm tracking-[0.16em] text-accent md:col-span-1">{service.number}</p>
              <h4 className="font-display text-xl font-semibold tracking-[-0.03em] text-paper md:col-span-4 md:text-2xl">
                {service.title}
              </h4>
              <p className="text-sm leading-relaxed text-mute md:col-span-7">{service.description}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
