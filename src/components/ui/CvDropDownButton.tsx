import { useState } from "react"
import { Download } from "lucide-react"

import cvPt from "@/assets/cv/pt_cv_Vitor_Pereira.pdf?url"
import cvEn from "@/assets/cv/en_cv_Vitor_Pereira.pdf?url"
import cvLinkedin from "@/assets/cv/cv-linkedin.pdf?url"

const CV_OPTIONS = [
  { label: "PT", href: cvPt },
  { label: "EN", href: cvEn },
  { label: "LinkedIn", href: cvLinkedin },
]

export function CvDropdownButton() {
  const [open, setOpen] = useState(false)

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        className="liquid-glass inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-sm text-foreground transition-transform duration-300 hover:scale-[1.03]"
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        Baixar CV
        <Download className="h-4 w-4" />
      </button>
      {open && (
        <div className="liquid-glass absolute left-1/2 top-full z-20 mt-2 w-40 -translate-x-1/2 rounded-2xl py-2">
          {CV_OPTIONS.map((cv) => (
            <a
              key={cv.label}
              href={cv.href}
              download
              className="block px-4 py-2 text-sm text-foreground/80 transition-colors hover:text-foreground"
            >
              {cv.label}
            </a>
          ))}
        </div>
      )}
    </div>
  )
}
