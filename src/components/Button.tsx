import type { ReactNode } from "react"
import { Link } from "react-router-dom"

type ButtonProps = {
  children: ReactNode
  href?: string
  to?: string
  variant?: "primary" | "secondary"
  className?: string
  type?: "button" | "submit"
  disabled?: boolean
  onClick?: () => void
}

const variants = {
  primary:
    "bg-accent text-ink hover:bg-paper focus-visible:outline-accent",
  secondary:
    "border border-white/25 text-paper hover:border-accent hover:text-accent focus-visible:outline-accent",
}

export function Button({
  children,
  href,
  to,
  variant = "primary",
  className = "",
  type = "button",
  disabled = false,
  onClick,
}: ButtonProps) {
  const classes = `inline-flex min-h-12 items-center justify-center px-6 font-display text-[0.72rem] font-semibold tracking-[0.18em] uppercase transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick}>
        {children}
      </Link>
    )
  }

  if (href) {
    const external = href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("https://wa.me")
    return (
      <a
        href={href}
        className={classes}
        onClick={onClick}
        {...(external ? { target: href.startsWith("http") ? "_blank" : undefined, rel: href.startsWith("http") ? "noreferrer" : undefined } : {})}
      >
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  )
}
