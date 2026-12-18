import { Link } from "react-router-dom"
import { site } from "../data/site.ts"

type LogoProps = {
  tone?: "light" | "dark"
}

export function Logo({ tone = "light" }: LogoProps) {
  const text = tone === "light" ? "text-paper" : "text-ink"
  return (
    <Link
      to="/"
      className={`group inline-flex items-center gap-3 ${text}`}
      aria-label={`${site.name} home`}
    >
      <span className="relative grid h-9 w-9 place-items-center border border-accent font-display text-sm font-bold text-accent">
        F
        <span className="absolute -bottom-px -right-px h-1.5 w-1.5 bg-accent" />
      </span>
      <span className="font-display text-[0.95rem] font-semibold tracking-[0.28em]">
        {site.wordmark}
      </span>
    </Link>
  )
}
