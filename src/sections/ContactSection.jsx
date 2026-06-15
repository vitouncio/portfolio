import wppsvg from "@/assets/logos/whatsapp-svgrepo-com.svg"
import { Mail } from "lucide-react"
import { LightRays } from "@/components/ui/LightRays"
import { TextAnimate } from "@/components/ui/TextAnimate"

export const ContactSection = () => {
  return (
    <section
      id="contact"
      className="liquid-glass relative scroll-mt-28 overflow-hidden rounded-[2.5rem] px-6 py-20 text-center md:px-12"
    >
      <LightRays className="-z-10" count={6} speed={18} blur={42} length="70vh" />
      <p className="text-xs uppercase tracking-[0.45em] text-muted-foreground">
        Contato
      </p>
      <TextAnimate
        as="h2"
        animation="blurInUp"
        className="font-display mx-auto mt-4 max-w-3xl text-4xl font-normal leading-[1.05] tracking-[-1px] text-foreground md:text-6xl"
      >
        Pronto para criar algo memorável?
      </TextAnimate>
      <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
        Envie uma mensagem e vamos construir juntos a próxima experiência que o
        seu público não vai esquecer.
      </p>
      <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <a
          href="mailto:vpereira.dev@gmail.com"
          className="liquid-glass flex items-center gap-2 rounded-full px-8 py-4 text-sm text-foreground transition-transform duration-300 hover:scale-[1.03]"
        >
          Conversar agora <Mail className="size-4" />
        </a>
        <span className="text-sm font-medium text-muted-foreground">ou</span>
        <a
          href="https://wa.me/5531971012450?text=Ol%C3%A1!%20%F0%9F%91%8B%F0%9F%8F%BD%0AVim%20atrav%C3%A9s%20do%20seu%20portf%C3%B3lio."
          target="_blank"
          rel="noopener noreferrer"
          className="liquid-glass flex items-center gap-2 rounded-full px-8 py-4 text-sm text-foreground transition-transform duration-300 hover:scale-[1.03]"
        >
          Envie uma mensagem
          <img src={wppsvg} alt="WhatsApp" className="size-4" />
        </a>
      </div>
    </section>
  )
}
