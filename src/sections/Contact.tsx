import { useState, type FormEvent } from "react"
import { services } from "../data/services.ts"
import { site, socialLabels, type SocialKey } from "../data/site.ts"
import { Button } from "../components/Button.tsx"
import { Container } from "../components/Container.tsx"
import { SectionHeading } from "../components/SectionHeading.tsx"

type Status = "idle" | "loading" | "success" | "error"

type Fields = {
  name: string
  email: string
  service: string
  message: string
}

const emptyFields: Fields = {
  name: "",
  email: "",
  service: "Not sure yet",
  message: "",
}

export function Contact() {
  const [fields, setFields] = useState<Fields>(emptyFields)
  const [status, setStatus] = useState<Status>("idle")
  const [feedback, setFeedback] = useState("")
  const formspreeId = import.meta.env.VITE_FORMSPREE_ID?.trim() ?? ""
  const socials = (Object.keys(site.socials) as SocialKey[])
    .map((key) => ({ key, href: site.socials[key], label: socialLabels[key] }))
    .filter((item) => item.href.length > 0)

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const name = fields.name.trim()
    const email = fields.email.trim()
    const message = fields.message.trim()

    if (name.length < 2) {
      setStatus("error")
      setFeedback("Please add your name.")
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error")
      setFeedback("Please add a valid email address so a reply is possible.")
      return
    }
    if (message.length < 10) {
      setStatus("error")
      setFeedback("Please add a short note about the project, at least a sentence.")
      return
    }

    if (formspreeId) {
      setStatus("loading")
      setFeedback("")
      try {
        const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            service: fields.service,
            message,
          }),
        })
        if (!response.ok) {
          throw new Error("Form request failed")
        }
        setStatus("success")
        setFeedback("Message sent. Thank you — I'll reply by email.")
        setFields(emptyFields)
      } catch {
        setStatus("error")
        setFeedback("The message could not be sent. Please try again in a moment.")
      }
      return
    }

    if (site.email) {
      const subject = encodeURIComponent(`Project inquiry from ${name}`)
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nService: ${fields.service}\n\n${message}`,
      )
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
      setStatus("success")
      setFeedback("Your email app should open with this message ready to send.")
      return
    }

    setStatus("error")
    setFeedback(
      "This form is not connected to an inbox yet. Add an email address or a Formspree ID in the site configuration before messages can be delivered.",
    )
  }

  return (
    <section id="contact" className="scroll-mt-24 border-t border-line py-20 md:py-28" aria-labelledby="contact-heading">
      <Container>
        <SectionHeading
          index="07"
          label="Contact"
          title="Let's create something meaningful."
          text="For a commission or a collaboration, share the goal, the audience, and any references you already have."
        />
        <h3 id="contact-heading" className="sr-only">
          Contact
        </h3>
        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <ContactRow label="Email" value={site.email} href={site.email ? `mailto:${site.email}` : ""} />
            <ContactRow
              label="WhatsApp"
              value={site.whatsapp ? `+${site.whatsapp}` : ""}
              href={site.whatsapp ? `https://wa.me/${site.whatsapp}` : ""}
            />
            {socials.map((item) => (
              <ContactRow key={item.key} label={item.label} value={item.label} href={item.href} external />
            ))}
            {socials.length === 0 ? (
              <p className="mt-6 text-sm leading-relaxed text-mute">
                LinkedIn, Behance, Dribbble, and Instagram are not published yet.
              </p>
            ) : null}
            {!formspreeId && !site.email ? (
              <p className="mt-6 border border-line bg-panel px-4 py-4 text-sm leading-relaxed text-mute">
                Direct delivery is not connected yet. The form is built and validates every field. It will send once an
                email or Formspree ID is added in the site configuration.
              </p>
            ) : null}
          </div>
          <form className="grid gap-5 lg:col-span-8" onSubmit={onSubmit} noValidate>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                id="name"
                label="Name"
                value={fields.name}
                onChange={(name) => setFields((current) => ({ ...current, name }))}
                autoComplete="name"
              />
              <Field
                id="email"
                label="Email"
                type="email"
                value={fields.email}
                onChange={(email) => setFields((current) => ({ ...current, email }))}
                autoComplete="email"
              />
            </div>
            <label className="grid gap-2" htmlFor="service">
              <span className="font-display text-[0.68rem] tracking-[0.16em] text-mute uppercase">Project type</span>
              <select
                id="service"
                name="service"
                value={fields.service}
                onChange={(event) => setFields((current) => ({ ...current, service: event.target.value }))}
                className="min-h-12 border border-line bg-ink px-3 text-sm text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <option>Not sure yet</option>
                {services.map((service) => (
                  <option key={service.title}>{service.title}</option>
                ))}
              </select>
            </label>
            <label className="grid gap-2" htmlFor="message">
              <span className="font-display text-[0.68rem] tracking-[0.16em] text-mute uppercase">Message</span>
              <textarea
                id="message"
                name="message"
                rows={6}
                value={fields.message}
                onChange={(event) => setFields((current) => ({ ...current, message: event.target.value }))}
                className="border border-line bg-ink px-3 py-3 text-sm leading-relaxed text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              />
            </label>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button type="submit" disabled={status === "loading"}>
                {status === "loading" ? "Sending" : "Send message"}
              </Button>
              <p
                role="status"
                className={`text-sm ${status === "error" ? "text-accent" : "text-mute"}`}
              >
                {feedback}
              </p>
            </div>
          </form>
        </div>
      </Container>
    </section>
  )
}

function Field({
  id,
  label,
  value,
  onChange,
  type = "text",
  autoComplete,
}: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  type?: string
  autoComplete?: string
}) {
  return (
    <label className="grid gap-2" htmlFor={id}>
      <span className="font-display text-[0.68rem] tracking-[0.16em] text-mute uppercase">{label}</span>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-12 border border-line bg-ink px-3 text-sm text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      />
    </label>
  )
}

function ContactRow({
  label,
  value,
  href,
  external = false,
}: {
  label: string
  value: string
  href: string
  external?: boolean
}) {
  return (
    <div className="border-b border-line py-4">
      <p className="font-display text-[0.68rem] tracking-[0.16em] text-accent uppercase">{label}</p>
      {href ? (
        <a
          href={href}
          className="mt-1 inline-block text-sm text-paper underline-offset-4 hover:underline"
          {...(external || href.startsWith("http")
            ? { target: "_blank", rel: "noreferrer" }
            : {})}
        >
          {value}
        </a>
      ) : (
        <p className="mt-1 text-sm text-mute">Not published yet</p>
      )}
    </div>
  )
}
