import { CvDropdownButton } from "@/components/ui/CvDropdownButton"

export const HeroSection = ({ capabilities }) => {
  return (
    <section
      id="hero"
      className="relative z-10 flex min-h-[calc(100vh-5.5rem)] flex-col items-center justify-center px-6 pb-28 pt-16 text-center"
    >
      <p className="animate-fade-rise text-xs uppercase tracking-[0.45em] text-muted-foreground">
        Vitor Pereira · Desenvolvedor Full Stack
      </p>

      <h1
        className="animate-fade-rise mt-8 max-w-5xl text-5xl font-normal leading-[0.95] tracking-[-2.46px] text-foreground sm:text-7xl md:text-8xl"
        style={{ fontFamily: "'Instrument Serif', serif" }}
      >
        Onde <em className="not-italic text-muted-foreground">ideias</em> ganham
        vida <em className="not-italic text-muted-foreground">em código.</em>
      </h1>

      <p className="animate-fade-rise-delay mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
        Minha abordagem mistura pesquisa profunda, prototipagem rápida e estética
        precisa para revelar experiências digitais que parecem inevitáveis.
      </p>

      <div className="animate-fade-rise-delay-2 mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <a
          href="#projects"
          className="liquid-glass cursor-pointer rounded-full px-14 py-5 text-base text-foreground transition-transform duration-300 hover:scale-[1.03]"
        >
          Ver projetos
        </a>
        <CvDropdownButton />
      </div>

      {capabilities?.length > 0 && (
        <div className="animate-fade-rise-delay-2 mt-14 flex flex-wrap justify-center gap-3">
          {capabilities.map((capability) => (
            <span
              key={capability}
              className="liquid-glass rounded-full px-5 py-2 text-[11px] font-medium uppercase tracking-[0.3em] text-foreground/75"
            >
              {capability}
            </span>
          ))}
        </div>
      )}
    </section>
  )
}
