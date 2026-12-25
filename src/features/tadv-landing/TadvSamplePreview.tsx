import { useState } from "react"
import { ChevronRight, Download, ExternalLink, FileText, X } from "lucide-react"
import { Dialog } from "@/components/ui/dialog"
import { cn } from "@/lib/utils"
import type { Language } from "@/shared/types/app"
import { TadvInfoPage, useTadvInfoPage } from "./TadvInfoPage"
import { tadvCardClass, tadvInfoCardClass } from "./tadvStyles"
import { R2_PUBLIC_BASE } from "@/lib/mediaUrl"

const pdfUrl = `${R2_PUBLIC_BASE}/tadv.pdf`

// Rendered from the original PDF so mobile viewers can scroll through every page.
const pages = Object.entries(import.meta.glob<string>("./sample-exam/*.webp", {
  eager: true,
  import: "default",
  query: "?url",
})).sort(([a], [b]) => a.localeCompare(b, "en", { numeric: true }))

export function TadvSamplePreview({ lang }: { lang: Language }) {
  const { mobile, open, openPage, closePage } = useTadvInfoPage("de-mau")
  const [downloading, setDownloading] = useState(false)
  const [failed, setFailed] = useState(false)

  // Browsers ignore the download attribute for cross-origin links.
  async function downloadPdf() {
    setDownloading(true)
    setFailed(false)
    try {
      const response = await fetch(pdfUrl)
      if (!response.ok) throw new Error(String(response.status))
      const url = URL.createObjectURL(await response.blob())
      const link = document.createElement("a")
      link.href = url
      link.download = "tadv.pdf"
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.setTimeout(() => URL.revokeObjectURL(url), 60000)
    } catch {
      setFailed(true)
    } finally {
      setDownloading(false)
    }
  }

  const vi = lang === "vi"
  const title = vi ? "Đề thi mẫu TADV mới nhất của trường" : "Latest official TADV sample exam"
  const close = vi ? "Đóng" : "Close"

  const pageImages = pages.map(([path, url], index) => (
    <img key={path} src={url} alt={vi ? `Trang ${index + 1}` : `Page ${index + 1}`}
      loading={index === 0 ? "eager" : "lazy"} width={1274} height={1800}
      className={cn("block h-auto w-full", mobile ? "rounded-[16px] border-2 border-slate-200 dark:border-white/10" : "shadow-sm")} />
  ))
  const actions = (
    <>
      {failed && (
        <p role="alert" className="w-full text-center text-sm">
          {vi ? "Không tải được PDF. Hãy mở trong tab mới để lưu đề." : "Download failed. Open in a new tab to save the PDF."}
        </p>
      )}
      <button type="button" disabled={downloading} onClick={downloadPdf} className="lp-btn lp-btn--primary lp-btn--sm !px-3">
        <Download className="h-4 w-4" />{vi ? "Tải về" : "Download"}
      </button>
      <a href={pdfUrl} target="_blank" rel="noopener noreferrer" className="lp-btn lp-btn--secondary lp-btn--sm !px-3">
        <ExternalLink className="h-4 w-4" />{vi ? "Mở trong tab mới" : "Open in new tab"}
      </a>
    </>
  )

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => { setFailed(false); openPage() }}
        className={cn(tadvCardClass, "tadv-track-card group flex h-full w-full items-center gap-3.5 p-3.5 text-left sm:gap-4 sm:p-4")}
      >
        <span className="grid h-16 w-16 shrink-0 place-items-center rounded-[14px] bg-rose-50 text-rose-500 dark:bg-rose-400/10 sm:h-20 sm:w-20">
          <FileText className="h-9 w-9 transition-transform group-hover:scale-105" aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-base font-black leading-snug tracking-[-0.02em] text-[#100F3E] dark:text-white sm:text-lg">
            {vi ? "Xem đề thi mẫu TADV mới nhất của trường" : "View the latest official TADV sample exam"}
          </span>
          <span className="mt-0.5 block text-[13px] font-semibold text-slate-500 dark:text-slate-300">
            PDF · {pages.length} {vi ? "trang" : "pages"}
          </span>
        </span>
        <ChevronRight className="h-5 w-5 shrink-0 text-slate-400 group-hover:text-sky-500" aria-hidden="true" />
      </button>
      {mobile ? (
        <TadvInfoPage lang={lang} open={open} onClose={closePage} title={title} heading={vi ? "Đề thi mẫu" : "Sample exam"}>
          <section className={tadvInfoCardClass}>
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-500 dark:bg-rose-400/10">
                <FileText className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="text-sm font-black leading-5">{title}</h2>
                <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">PDF · {pages.length} {vi ? "trang" : "pages"}</p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">{actions}</div>
          </section>
          {pageImages}
        </TadvInfoPage>
      ) : (
      <Dialog open={open} onClose={closePage} title={title} closeLabel={close}
        panelClassName="lp-modal-frame max-w-4xl rounded-2xl bg-white text-[#100F3E] shadow-xl dark:bg-slate-900 dark:text-white sm:!h-[94dvh] sm:!max-h-none">
        <header className="flex shrink-0 items-center justify-between gap-3 px-4 py-2">
          <h2 className="text-base font-black">{title}</h2>
          <button type="button" aria-label={close} onClick={closePage} className="grid h-10 w-10 shrink-0 place-items-center rounded-xl hover:bg-slate-100 dark:hover:bg-white/10">
            <X className="h-5 w-5" />
          </button>
        </header>
        <div tabIndex={0} role="region" aria-label={title} className="min-h-0 flex-1 space-y-3 overflow-auto overscroll-contain bg-slate-100 p-1.5 dark:bg-slate-950 sm:p-4">
          {pageImages}
        </div>
        <footer className="flex shrink-0 flex-wrap justify-center gap-2 p-3 sm:p-4">
          {actions}
        </footer>
      </Dialog>
      )}
    </>
  )
}
