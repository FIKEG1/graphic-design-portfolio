import { useEffect } from "react"
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom"
import { Navbar } from "./components/Navbar.tsx"
import { Footer } from "./components/Footer.tsx"
import { Seo } from "./components/Seo.tsx"
import { Hero } from "./sections/Hero.tsx"
import { About } from "./sections/About.tsx"
import { Portfolio } from "./sections/Portfolio.tsx"
import { Services } from "./sections/Services.tsx"
import { Skills } from "./sections/Skills.tsx"
import { Process } from "./sections/Process.tsx"
import { Contact } from "./sections/Contact.tsx"
import { ProjectDetails } from "./pages/ProjectDetails.tsx"

function Home() {
  return (
    <>
      <Seo
        title="Fikadu — Graphic Designer & Creative Visual Designer"
        description="Graphic design portfolio for brand identity, social content, thumbnails, posters, and visual communication."
      />
      <main>
        <Hero />
        <About />
        <Portfolio />
        <Services />
        <Skills />
        <Process />
        <Contact />
      </main>
    </>
  )
}

function RouteEffects() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      window.requestAnimationFrame(() => {
        document.querySelector(hash)?.scrollIntoView({ block: "start" })
      })
    } else {
      window.scrollTo({ top: 0 })
    }
  }, [pathname, hash])

  return null
}

function AppRoutes() {
  return (
    <>
      <RouteEffects />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work/:slug" element={<ProjectDetails />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
