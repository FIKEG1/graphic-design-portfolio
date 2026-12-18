import type { ReactNode } from "react"

type ContainerProps = {
  children: ReactNode
  className?: string
  as?: "div" | "section" | "header" | "footer"
  id?: string
}

export function Container({
  children,
  className = "",
  as = "div",
  id,
}: ContainerProps) {
  const Tag = as
  return (
    <Tag
      id={id}
      className={`mx-auto w-full max-w-[90rem] px-6 md:px-10 lg:px-16 ${className}`}
    >
      {children}
    </Tag>
  )
}
