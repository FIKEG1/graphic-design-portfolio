import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { useLocation } from "react-router-dom"
import { navItems } from "../data/site.ts"
import { Container } from "./Container.tsx"
import { Logo } from "./Logo.tsx"

function itemHref(hash: string, pathname: string) {
  return pathname === "/" ? hash : `/${hash}`
}

export function Navbar() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${
        scrolled || open ? "border-line bg-ink/95 backdrop-blur-md" : "border-transparent bg-ink/70 backdrop-blur-sm"
      }`}
    >
      <Container className="flex h-[4.5rem] items-center justify-between gap-6">
        <Logo />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={itemHref(item.href, pathname)}
              className="font-display text-[0.72rem] tracking-[0.16em] text-mute uppercase transition-colors hover:text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href={itemHref("#contact", pathname)}
          className="hidden min-h-10 items-center border border-accent px-4 font-display text-[0.68rem] tracking-[0.16em] text-accent uppercase transition-colors hover:bg-accent hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent lg:inline-flex"
        >
          Start a project
        </a>
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center border border-line text-paper lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </Container>
      {open ? (
        <nav id="mobile-navigation" className="border-t border-line bg-ink lg:hidden" aria-label="Mobile">
          <Container className="flex flex-col py-6">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={itemHref(item.href, pathname)}
                onClick={() => setOpen(false)}
                className="border-b border-line py-4 font-display text-2xl font-semibold tracking-[-0.03em] text-paper uppercase"
              >
                {item.label}
              </a>
            ))}
          </Container>
        </nav>
      ) : null}
    </header>
  )
}
