import { motion } from "motion/react"
import { ArrowRight } from "lucide-react"

import { WordsPullUp } from "@/components/PrismaText"
import { PingPongVideo } from "@/components/ui/PingPongVideo"
import { CvDropdownButton } from "@/components/ui/CvDropdownButton"

const HERO_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4"

const NAV_ITEMS = [
  { label: "Sobre", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Projetos", href: "#projects" },
  { label: "GitHub", href: "https://github.com/vitouncio", external: true },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/vitor-pereira-3222a9122/",
    external: true,
  },
  { label: "Contato", href: "#contact" },
]

const CUSTOM_EASE = [0.16, 1, 0.3, 1] as const

export const PrismaHero = () => {
  return (
    <section className="h-screen p-4 md:p-6">
      <div className="relative h-full w-full overflow-hidden rounded-2xl md:rounded-[2rem]">
        {/* Background video — seamless ping-pong loop (no hard cut) */}
        <PingPongVideo
          src={HERO_VIDEO}
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Noise + gradient overlays */}
        <div className="noise-overlay pointer-events-none absolute inset-0 opacity-[0.7] mix-blend-overlay" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />

        {/* Navbar */}
        <nav className="absolute left-1/2 top-0 z-20 flex -translate-x-1/2 items-center gap-3 rounded-b-2xl bg-black px-4 py-2 sm:gap-6 md:gap-12 md:rounded-b-3xl md:px-8 lg:gap-14">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noreferrer" : undefined}
              className="text-[10px] transition-colors sm:text-xs md:text-sm"
              style={{ color: "rgba(225, 224, 204, 0.8)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#E1E0CC")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "rgba(225, 224, 204, 0.8)")
              }
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Hero content */}
        <div className="absolute bottom-0 left-0 right-0 z-10 px-5 pb-6 md:px-10 md:pb-10">
          <div className="grid grid-cols-12 items-end gap-4">
            <div className="col-span-12 lg:col-span-8">
              <h1
                className="font-medium leading-[0.85] tracking-[-0.07em] text-[26vw] sm:text-[24vw] md:text-[22vw] lg:text-[20vw] xl:text-[19vw] 2xl:text-[20vw]"
                style={{ color: "#E1E0CC" }}
              >
                <WordsPullUp text="Vitor" showAsterisk />
              </h1>
            </div>

            <div className="col-span-12 flex flex-col gap-6 lg:col-span-4 lg:pb-6">
              <motion.p
                className="text-xs leading-[1.2] text-primary/70 sm:text-sm md:text-base"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5, ease: CUSTOM_EASE }}
              >
                Vitor Pereira é desenvolvedor full stack que une pesquisa
                profunda, prototipagem rápida e estética precisa para
                transformar ideias em experiências digitais que parecem
                inevitáveis.
              </motion.p>

              <motion.div
                className="flex flex-col items-start gap-3 sm:flex-row sm:items-center"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.7, ease: CUSTOM_EASE }}
              >
                <a
                  href="#contact"
                  className="group inline-flex w-fit items-center gap-2 rounded-full bg-primary py-2 pl-6 pr-2 text-sm font-medium text-black transition-all duration-300 hover:gap-3 sm:text-base"
                >
                  Vamos conversar
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black transition-transform duration-300 group-hover:scale-110 sm:h-10 sm:w-10">
                    <ArrowRight className="h-4 w-4" style={{ color: "#E1E0CC" }} />
                  </span>
                </a>
                <CvDropdownButton />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
