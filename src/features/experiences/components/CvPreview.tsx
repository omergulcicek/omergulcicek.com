import { useRef, useState } from "react"
import type { MouseEvent } from "react"

import { DownloadIcon, FileTextIcon, SquareArrowOutUpRightIcon, XIcon } from "lucide-react"
import { cn } from "cn"

import { buttonVariants } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CV_PREVIEW_SIZE, CVS } from "@/features/experiences/constants/cv.constants"
import * as m from "@/paraglide/messages.js"
import { getLocale } from "@/paraglide/runtime.js"

type CvLanguage = keyof typeof CVS

type CvPreviewProps = { className?: string }

/**
 * A link to the CV in the page's language. A plain click shows the first page before anything is
 * downloaded; without JavaScript, or with a modifier key, it is an ordinary link to the PDF.
 */
export function CvPreview({ className }: CvPreviewProps) {
  const linkRef = useRef<HTMLAnchorElement>(null)
  const [open, setOpen] = useState(false)
  const locale = getLocale()

  const onClick = (event: MouseEvent) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    setOpen(true)
  }

  return (
    <>
      <a
        ref={linkRef}
        href={CVS[locale].file}
        target="_blank"
        rel="noreferrer"
        hrefLang={locale}
        type="application/pdf"
        aria-haspopup="dialog"
        onClick={onClick}
        className={cn(
          buttonVariants({ variant: "outline", size: "sm" }),
          "bg-card after:absolute after:-inset-1.5",
          className
        )}
      >
        <FileTextIcon aria-hidden />
        {m.experiences_cv_button()}
      </a>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          showCloseButton={false}
          finalFocus={linkRef}
          className="flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] flex-col gap-0 overflow-hidden rounded-xl p-0"
        >
          <CvPages initialLanguage={locale} />
        </DialogContent>
      </Dialog>
    </>
  )
}

/** The content of the dialog. It unmounts with it, so every opening starts in the page's language. */
function CvPages({ initialLanguage }: { initialLanguage: CvLanguage }) {
  const [language, setLanguage] = useState(initialLanguage)
  const languages: CvLanguage[] = initialLanguage === "en" ? ["en", "tr"] : ["tr", "en"]
  const { file } = CVS[language]

  return (
    <Tabs
      value={language}
      onValueChange={(value: CvLanguage) => setLanguage(value)}
      className="min-h-0 gap-0"
    >
      <div className="flex items-center gap-4 py-3 pr-3 pl-5">
        <DialogTitle className="text-base font-medium">{m.experiences_cv_button()}</DialogTitle>
        <TabsList aria-label={m.experiences_cv_language()}>
          {languages.map((value) => (
            <TabsTrigger
              key={value}
              value={value}
              className="px-3 text-muted-foreground hover:text-foreground data-[active]:bg-background data-[active]:text-foreground"
            >
              {CVS[value].language()}
            </TabsTrigger>
          ))}
        </TabsList>
        <DialogClose
          aria-label={m.experiences_cv_close()}
          className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "ml-auto")}
        >
          <XIcon aria-hidden />
        </DialogClose>
      </div>
      {languages.map((value) => (
        <TabsContent
          key={value}
          value={value}
          className="min-h-0 overflow-y-auto overscroll-contain border-y border-border focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-inset"
        >
          <img
            src={CVS[value].preview}
            alt={CVS[value].alt()}
            {...CV_PREVIEW_SIZE}
            className="h-auto w-full bg-white"
          />
        </TabsContent>
      ))}
      <div className="flex gap-2 p-3 sm:justify-end">
        <a
          href={file}
          target="_blank"
          rel="noreferrer"
          hrefLang={language}
          type="application/pdf"
          className={cn(buttonVariants({ variant: "outline" }), "flex-1 bg-card sm:flex-none")}
        >
          <SquareArrowOutUpRightIcon aria-hidden />
          {m.experiences_cv_open_tab()}
        </a>
        <a
          href={file}
          download
          hrefLang={language}
          type="application/pdf"
          className={cn(buttonVariants(), "flex-1 sm:flex-none")}
        >
          <DownloadIcon aria-hidden />
          {m.experiences_cv_download()}
        </a>
      </div>
    </Tabs>
  )
}
