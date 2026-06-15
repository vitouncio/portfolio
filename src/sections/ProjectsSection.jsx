import { ArrowUpRight } from "lucide-react"

import { TextAnimate } from "@/components/ui/TextAnimate"
import { ProjectCard } from "@/components/ui/ProjectCard"

export const ProjectsSection = ({ projects }) => {
  return (
    <section id="projects" className="scroll-mt-28 space-y-10">
      <div className="max-w-3xl">
        <p className="text-xs uppercase tracking-[0.45em] text-muted-foreground">
          Projetos
        </p>
        <TextAnimate
          as="h2"
          animation="slideUp"
          className="font-display mt-4 text-4xl font-normal leading-[1.05] tracking-[-1px] text-foreground md:text-6xl"
        >
          Selecionados a dedo.
        </TextAnimate>
        <p className="mt-6 text-base text-muted-foreground md:text-lg">
          Projetos recentes liderados do briefing à entrega, equilibrando estratégia, narrativa e tecnologia.
        </p>
      </div>

      <div className="grid gap-x-4 gap-y-4 md:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.slug ?? `${project.title}-${index}`}
            project={project}
            index={index}
          />
        ))}
      </div>
    </section>
  )
}
