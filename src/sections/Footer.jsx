export const SiteFooter = () => {
  return (
    <footer className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-6 pb-16 text-center text-xs uppercase tracking-[0.35em] text-muted-foreground md:px-8">
      <span className="font-display text-2xl tracking-tight text-foreground">
        Vitor Pereira<sup className="text-[0.5em]">®</sup>
      </span>
      <span>
        © {new Date().getFullYear()} Vitor Pereira de Oliveira — disponível para
        colaborações globais
      </span>
    </footer>
  )
}
