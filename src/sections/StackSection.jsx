import { LightRays } from "@/components/ui/LightRays"
import { ScrollOrbit } from "@/components/ui/ScrollOrbit"
import { TextAnimate } from "@/components/ui/TextAnimate"
import docker from "@/assets/logos/docker-icon-svgrepo-com.svg"
import express from "@/assets/logos/express-svgrepo-com.svg"
import git from "@/assets/logos/git-svgrepo-com.svg"
import java from "@/assets/logos/java-svgrepo-com.svg"
import mysql from "@/assets/logos/mysql-svgrepo-com.svg"
import nextjs from "@/assets/logos/next-dot-js-svgrepo-com.svg"
import nodejs from "@/assets/logos/node-svgrepo-com.svg"
import python from "@/assets/logos/python-svgrepo-com.svg"
import react from "@/assets/logos/react-svgrepo-com.svg"
import spring from "@/assets/logos/spring-icon-svgrepo-com.svg"
import tailwind from "@/assets/logos/tailwind-svgrepo-com.svg"
import vite from "@/assets/logos/vite-svg.svg"


const orbitLogos = [
  { src: docker, alt: "Docker" },
  { src: git, alt: "Git" },
  { src: java, alt: "Java" },
  { src: mysql, alt: "MySQL" },
  { src: nextjs, alt: "Next.js" },
  { src: nodejs, alt: "Node.js" },
  { src: python, alt: "Python" },
  { src: react, alt: "React" },
  { src: spring, alt: "Spring" },
  { src: tailwind, alt: "Tailwind CSS" },
  { src: vite, alt: "Vite" },
  {src: express, alt: "Express"},
]

export const StackSection = ({ items }) => {
  return (
    <section
      id="stack"
      className="liquid-glass relative scroll-mt-28 overflow-hidden rounded-[2.5rem] px-6 py-16 md:px-12"
    >
      <LightRays className="-z-10" count={7} speed={20} blur={36} length="65vh" />
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center">
        <div className="flex flex-col items-center gap-10 text-center lg:items-start lg:text-left">
          <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.45em] text-muted-foreground">
            Stack &amp; Competências
          </p>
          <TextAnimate
            as="h2"
            animation="slideUp"
            className="font-display mt-4 text-4xl font-normal leading-[1.05] tracking-[-1px] text-foreground md:text-6xl"
          >
            A tecnologia certa para cada fase.
          </TextAnimate>
          <p className="mt-6 text-base text-muted-foreground">
            Prototipagem veloz, arquitetura resiliente e experiências que brilham.
          </p>
          </div>
          <div className="grid w-full gap-4 sm:grid-cols-2">
            {items.map((tech) => (
              <div
                key={tech.label}
                className="liquid-glass rounded-2xl px-6 py-5 text-left transition-transform duration-300 hover:scale-[1.02]"
              >
                <div className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
                  {tech.emphasis}
                </div>
                <div className="mt-3 text-lg font-medium text-foreground">{tech.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative mx-auto mt-3 flex w-full max-w-md items-center justify-center lg:mt-0 lg:justify-end">
          <ScrollOrbit items={orbitLogos} centerLabel="stack" />
        </div>
      </div>
    </section>
  )
}
