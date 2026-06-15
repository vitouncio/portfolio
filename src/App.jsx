import React, { useEffect } from "react"
import { Github, Home, Linkedin, Mail } from "lucide-react"

import { Dock, DockIcon } from "@/components/ui/Dock"
import { SexyScroll } from "@/components/ui/SexyScroll"
import {
  aboutHighlights,
  featuredProjects,
  stackItems,
} from "@/data/portfolio"
import { AboutSection } from "@/sections/AboutSection"
import { ContactSection } from "@/sections/ContactSection"
import { SiteFooter } from "@/sections/Footer"
import { PrismaHero } from "@/sections/PrismaHero"
import { ProjectsSection } from "@/sections/ProjectsSection"
import { StackSection } from "@/sections/StackSection"

const App = () => {
  useEffect(() => {
    document.documentElement.classList.add("dark")
    document.body.classList.add("dark")
  }, [])

  const scrollToTop = () =>
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })

  return (
    <div id="top" className="relative min-h-screen bg-background text-foreground">
      <SexyScroll />
      <main>
        {/* Kinetic hero with its own seamless ping-pong background video */}
        <PrismaHero />

        {/* Content sections on a solid black surface */}
        <div className="relative z-10 bg-background">
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-32 px-6 py-32 md:px-8">
            <AboutSection highlights={aboutHighlights} />
            <StackSection items={stackItems} />
            <ProjectsSection projects={featuredProjects} />
            <ContactSection />
          </div>
          <SiteFooter />
        </div>
      </main>

      <Dock
        className="liquid-glass fixed bottom-8 left-1/2 z-50 -translate-x-1/2 rounded-full border-none"
        iconSize={56}
        iconMagnification={60}
      >
        <DockIcon>
          <button
            onClick={scrollToTop}
            className="flex size-full items-center justify-center rounded-full text-white/80 transition hover:text-white"
            aria-label="Ir para o topo"
          >
            <Home className="size-5" />
          </button>
        </DockIcon>
        <DockIcon>
          <a
            href="https://github.com/vitouncio"
            target="_blank"
            rel="noreferrer"
            className="flex size-full items-center justify-center rounded-full text-white/80 transition hover:text-white"
            aria-label="GitHub"
          >
            <Github className="size-5" />
          </a>
        </DockIcon>
        <DockIcon>
          <a
            href="https://www.linkedin.com/in/vitor-pereira-3222a9122/"
            target="_blank"
            rel="noreferrer"
            className="flex size-full items-center justify-center rounded-full text-white/80 transition hover:text-white"
            aria-label="LinkedIn"
          >
            <Linkedin className="size-5" />
          </a>
        </DockIcon>
        <DockIcon>
          <a
            href="mailto:vpereira.dev@gmail.com"
            className="flex size-full items-center justify-center rounded-full text-white/80 transition hover:text-white"
            aria-label="Email"
          >
            <Mail className="size-5" />
          </a>
        </DockIcon>
      </Dock>
    </div>
  )
}

export default App
