export const SiteHeader = ({ navItems }) => {
  return (
    <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-8 py-6">
      <a
        href="#top"
        className="font-display text-3xl tracking-tight text-foreground"
      >
        Vitor Pereira<sup className="text-xs">®</sup>
      </a>

      <nav className="hidden items-center gap-10 md:flex">
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className={
              "text-sm transition-colors " +
              (item.active
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground")
            }
          >
            {item.label}
          </a>
        ))}
      </nav>

      <a
        href="#contact"
        className="liquid-glass rounded-full px-6 py-2.5 text-sm text-foreground transition-transform duration-300 hover:scale-[1.03]"
      >
        Vamos conversar
      </a>
    </header>
  )
}
