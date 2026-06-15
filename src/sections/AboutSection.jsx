import { BrushReveal } from "@/components/ui/BrushReveal"
import { TerminalResume } from "@/components/ui/TerminalResume"
import { TextAnimate } from "@/components/ui/TextAnimate"
import vitorPhoto from "@/assets/about/yo.jpeg"

export const AboutSection = ({ highlights }) => {
  return (
    <section
      id="about"
      className="relative isolate scroll-mt-28 overflow-hidden rounded-[2.5rem] px-6 py-20 md:px-12 md:py-24"
    >
      {/* Background — brushed photo of Vitor, mirrored horizontally */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-0 w-full -scale-x-100 md:w-[64%]">
        <BrushReveal
          flip
          src={vitorPhoto}
          alt="Vitor Pereira programando"
          objectPosition="center top"
          className="h-full w-full opacity-70"
        />
      </div>
      {/* Scrims keep the left-hand copy readable over the photo */}
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-black via-black/1 to-transparent" />
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-black/70 via-transparent to-black/70" />
      {/* Fade the photo's right edge into black so its boundary is not visible */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,transparent_45%,rgba(0,0,0,0.7)_56%,#000_64%)]" />

      <div className="relative z-10 grid gap-12 lg:grid-cols-2 lg:items-center">
        <div className="max-w-xl">
          <p className="text-xs uppercase tracking-[0.45em] text-muted-foreground">
            Sobre mim
          </p>
          <TextAnimate
            as="h2"
            animation="slideUp"
            className="font-display mt-4 text-4xl font-normal leading-[1.05] tracking-[-1px] text-foreground md:text-6xl"
          >
            Construo produtos do início ao fim.
          </TextAnimate>
          <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-muted-foreground md:text-lg">
            Da descoberta à evolução, uno times multifuncionais em torno de uma
            narrativa clara — equilibrando UX, código limpo e entrega
            consistente.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="liquid-glass rounded-3xl p-6 text-left transition-transform duration-300 hover:scale-[1.02]"
              >
                <h3 className="text-xs font-medium uppercase tracking-[0.3em] text-foreground/70">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {item.copy}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:justify-self-end lg:pl-8">
          <TerminalResume className="w-full sm:w-[460px]" />
        </div>
      </div>
    </section>
  )
}
