type SectionHeadingProps = {
  index: string
  label: string
  title: string
  text?: string
}

export function SectionHeading({ index, label, title, text }: SectionHeadingProps) {
  return (
    <div className="grid gap-6 border-t border-line pt-8 lg:grid-cols-12 lg:gap-8 lg:pt-10">
      <div className="lg:col-span-6">
        <p className="font-display text-[0.72rem] font-medium tracking-[0.22em] text-accent uppercase">
          {index}
          <span className="mx-2 text-mute">/</span>
          {label}
        </p>
        <h2 className="mt-4 max-w-xl font-display text-[clamp(2.1rem,4vw,3.6rem)] leading-[0.95] font-bold tracking-[-0.03em] text-paper uppercase">
          {title}
        </h2>
      </div>
      {text ? (
        <p className="max-w-md text-base leading-relaxed text-mute lg:col-span-5 lg:col-start-8 lg:self-end">
          {text}
        </p>
      ) : null}
    </div>
  )
}
