import { useEffect } from "react"
import { site } from "../data/site.ts"

type SeoProps = {
  title: string
  description: string
  path?: string
}

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  const selector = `meta[${attr}="${key}"]`
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement("meta")
    element.setAttribute(attr, key)
    document.head.appendChild(element)
  }
  element.setAttribute("content", content)
}

export function Seo({ title, description, path = "/" }: SeoProps) {
  useEffect(() => {
    document.title = title
    upsertMeta("name", "description", description)
    upsertMeta("property", "og:title", title)
    upsertMeta("property", "og:description", description)
    upsertMeta("property", "og:type", "website")
    upsertMeta("name", "twitter:card", "summary_large_image")
    upsertMeta("name", "twitter:title", title)
    upsertMeta("name", "twitter:description", description)

    const imagePath = "/og.png"
    const image = site.url ? `${site.url}${imagePath}` : imagePath
    upsertMeta("property", "og:image", image)
    upsertMeta("name", "twitter:image", image)

    if (site.url) {
      const canonicalHref = `${site.url}${path}`
      upsertMeta("property", "og:url", canonicalHref)
      let canonical = document.head.querySelector('link[rel="canonical"]')
      if (!canonical) {
        canonical = document.createElement("link")
        canonical.setAttribute("rel", "canonical")
        document.head.appendChild(canonical)
      }
      canonical.setAttribute("href", canonicalHref)
    }
  }, [title, description, path])

  return null
}
