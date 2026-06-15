import { ScrollRevealText, WordsPullUpMultiStyle } from "@/components/PrismaText"

export const PrismaAbout = () => {
  return (
    <section id="about" className="scroll-mt-10 bg-black px-4 py-20 md:py-28">
      <div className="mx-auto max-w-6xl rounded-[2rem] bg-[#101010] px-6 py-20 text-center md:py-28">
        <p className="text-[10px] uppercase tracking-[0.3em] text-primary sm:text-xs">
          Full Stack
        </p>

        <div className="mx-auto mt-6 max-w-3xl text-3xl leading-[0.95] text-primary sm:text-4xl sm:leading-[0.9] md:text-5xl lg:text-6xl xl:text-7xl">
          <WordsPullUpMultiStyle
            segments={[
              { text: "Eu sou Vitor Pereira,", className: "font-normal" },
              {
                text: "desenvolvedor full stack.",
                className: "italic font-serif",
              },
              {
                text: "Tenho experiência em React, Node, Java e automações orientadas a dados.",
                className: "font-normal",
              },
            ]}
          />
        </div>

        <ScrollRevealText
          className="mx-auto mt-12 max-w-2xl text-xs leading-relaxed text-primary sm:text-sm md:text-base"
          text="Nos últimos anos, construí produtos do início ao fim — de aplicações Next.js e APIs Node a sistemas Java — sempre unindo times multifuncionais em torno de uma narrativa clara. Trago disciplina de documentação, testes e aprendizado contínuo para evoluir rápido junto aos times e produtos."
        />
      </div>
    </section>
  )
}
