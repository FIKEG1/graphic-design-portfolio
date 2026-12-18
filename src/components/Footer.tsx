import { ArrowUp } from "lucide-react"
import { useLocation } from "react-router-dom"
import { navItems, site, socialLabels, type SocialKey } from "../data/site.ts"
import { Container } from "./Container.tsx"
import { Logo } from "./Logo.tsx"

const year = new Date().getFullYear()

function itemHref(hash: string, pathname: string) {
  return pathname === "/" ? hash : `/${hash}`
}

export function Footer() {
  const { pathname } = useLocation()
  const socials = (Object.keys(site.socials) as SocialKey[])
    .map((key) => ({ key, href: site.socials[key], label: socialLabels[key] }))
    .filter((item) => item.href.length > 0)

  return (
    <footer className="border-t border-line bg-ink">
      <Container className="grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-mute">{site.role}</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-mute">{site.message}</p>
        </div>
        <div className="md:col-span-3">
          <p className="font-display text-[0.68rem] tracking-[0.18em] text-accent uppercase">Navigate</p>
          <ul className="mt-4 space-y-3">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={itemHref(item.href, pathname)}
                  className="text-sm text-mute transition-colors hover:text-paper"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-4">
          <p className="font-display text-[0.68rem] tracking-[0.18em] text-accent uppercase">Profiles</p>
          {socials.length > 0 ? (
            <ul className="mt-4 space-y-3">
              {socials.map((item) => (
                <li key={item.key}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-mute transition-colors hover:text-paper"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-mute">
              Social profiles are not published yet.
            </p>
          )}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="mt-8 inline-flex items-center gap-2 font-display text-[0.68rem] tracking-[0.16em] text-paper uppercase transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            Back to top
            <ArrowUp size={14} aria-hidden="true" />
          </button>
        </div>
      </Container>
      <Container className="flex flex-col gap-2 border-t border-line py-6 text-xs text-mute sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {site.name}. All rights reserved.
        </p>
        <p>Space Grotesk and Inter. Built as a personal portfolio.</p>
      </Container>
    </footer>
  )
}
