import type { FrameKind } from "../data/projects.ts"

type PlaceholderFrameProps = {
  kind: FrameKind
  label: string
  className?: string
}

const plates: Record<FrameKind, { kicker: string; lines: [string, string] }> = {
  identity: { kicker: "Mark", lines: ["Logo", "system"] },
  social: { kicker: "Feed", lines: ["Social", "frames"] },
  thumbnail: { kicker: "16:9", lines: ["Thumb", "nail"] },
  poster: { kicker: "Print", lines: ["Poster", "study"] },
  photo: { kicker: "Image", lines: ["Photo", "composite"] },
  marketing: { kicker: "Ads", lines: ["Campaign", "graphic"] },
  editorial: { kicker: "Spread", lines: ["Editorial", "layout"] },
  interface: { kicker: "Screen", lines: ["Interface", "study"] },
}

export function PlaceholderFrame({ kind, label, className = "" }: PlaceholderFrameProps) {
  const plate = plates[kind]
  return (
    <div className={`relative overflow-hidden bg-panel ${className}`} aria-hidden="true">
      <CropMarks />
      <div className="absolute inset-5 border border-line sm:inset-6">
        <FrameArt kind={kind} />
        <div className="absolute inset-0 flex flex-col justify-between p-4 sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <span className="font-display text-[0.65rem] tracking-[0.22em] text-accent uppercase">
              {plate.kicker}
            </span>
            <span className="border border-accent/70 px-2 py-1 font-display text-[0.62rem] tracking-[0.16em] text-accent uppercase">
              Placeholder
            </span>
          </div>
          <div>
            <p className="font-display text-[clamp(1.6rem,3vw,2.4rem)] leading-none font-bold tracking-[-0.04em] text-paper uppercase">
              {plate.lines[0]}
              <br />
              {plate.lines[1]}
            </p>
            <p className="mt-3 max-w-[16rem] text-xs leading-relaxed text-mute">{label}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function CropMarks() {
  const arm = "absolute h-3 w-3 border-accent"
  return (
    <>
      <span className={`${arm} top-2 left-2 border-t border-l`} />
      <span className={`${arm} top-2 right-2 border-t border-r`} />
      <span className={`${arm} bottom-2 left-2 border-b border-l`} />
      <span className={`${arm} right-2 bottom-2 border-r border-b`} />
    </>
  )
}

function FrameArt({ kind }: { kind: FrameKind }) {
  if (kind === "identity") {
    return (
      <svg className="absolute inset-0 h-full w-full opacity-80" viewBox="0 0 400 500" fill="none">
        <circle cx="250" cy="180" r="70" stroke="#2c2c2c" />
        <circle cx="250" cy="180" r="46" stroke="#FFD166" strokeOpacity="0.7" />
        <path d="M70 360H330" stroke="#2c2c2c" />
        <path d="M70 384H240" stroke="#2c2c2c" />
      </svg>
    )
  }
  if (kind === "social") {
    return (
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 500" fill="none">
        <rect x="48" y="70" width="90" height="90" stroke="#2c2c2c" />
        <rect x="154" y="70" width="90" height="90" stroke="#2c2c2c" />
        <rect x="260" y="70" width="90" height="90" stroke="#FFD166" strokeOpacity="0.8" />
        <rect x="48" y="176" width="90" height="90" stroke="#2c2c2c" />
        <rect x="154" y="176" width="90" height="90" stroke="#2c2c2c" />
        <rect x="260" y="176" width="90" height="90" stroke="#2c2c2c" />
      </svg>
    )
  }
  if (kind === "thumbnail") {
    return (
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 500" fill="none">
        <rect x="40" y="150" width="320" height="180" stroke="#2c2c2c" />
        <path d="M176 210L236 240L176 270V210Z" stroke="#FFD166" />
      </svg>
    )
  }
  if (kind === "poster") {
    return (
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 500" fill="none">
        <rect x="230" y="60" width="110" height="300" stroke="#FFD166" strokeOpacity="0.75" />
        <path d="M60 390H200" stroke="#2c2c2c" />
        <path d="M60 410H160" stroke="#2c2c2c" />
      </svg>
    )
  }
  if (kind === "photo") {
    return (
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 500" fill="none">
        <path d="M0 380L400 80" stroke="#2c2c2c" />
        <circle cx="150" cy="190" r="54" stroke="#FFD166" strokeOpacity="0.8" />
        <path d="M40 430H220" stroke="#2c2c2c" />
      </svg>
    )
  }
  if (kind === "marketing") {
    return (
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 500" fill="none">
        <rect x="36" y="150" width="328" height="72" stroke="#2c2c2c" />
        <rect x="36" y="238" width="200" height="72" stroke="#FFD166" strokeOpacity="0.8" />
        <rect x="248" y="238" width="116" height="72" stroke="#2c2c2c" />
      </svg>
    )
  }
  if (kind === "editorial") {
    return (
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 500" fill="none">
        <path d="M200 50V450" stroke="#2c2c2c" />
        <path d="M48 120H170" stroke="#FFD166" strokeOpacity="0.8" />
        <path d="M48 148H150" stroke="#2c2c2c" />
        <path d="M48 168H160" stroke="#2c2c2c" />
        <path d="M230 120H352" stroke="#2c2c2c" />
        <path d="M230 148H330" stroke="#2c2c2c" />
        <rect x="230" y="190" width="122" height="90" stroke="#2c2c2c" />
      </svg>
    )
  }
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 500" fill="none">
      <rect x="48" y="70" width="304" height="250" stroke="#2c2c2c" />
      <path d="M48 118H352" stroke="#2c2c2c" />
      <rect x="70" y="146" width="120" height="70" stroke="#FFD166" strokeOpacity="0.8" />
      <path d="M210 160H330" stroke="#2c2c2c" />
      <path d="M210 180H300" stroke="#2c2c2c" />
      <rect x="48" y="340" width="70" height="28" stroke="#2c2c2c" />
      <rect x="130" y="340" width="70" height="28" stroke="#2c2c2c" />
    </svg>
  )
}
