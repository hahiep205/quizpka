import { useCallback, useEffect, useState, type ReactNode } from "react"
import { ArrowLeft } from "lucide-react"
import { Dialog } from "@/components/ui/dialog"
import type { Language } from "@/shared/types/app"

const PARAM = "xem"
/** Cùng mốc với thanh điều hướng dưới (md:hidden). */
const MOBILE_QUERY = "(max-width: 767.98px)"

const matchesMobile = () => window.matchMedia?.(MOBILE_QUERY).matches ?? false

const readSlug = () => new URLSearchParams(window.location.search).get(PARAM)

function urlWithSlug(slug: string | null) {
  const url = new URL(window.location.href)
  if (slug) url.searchParams.set(PARAM, slug)
  else url.searchParams.delete(PARAM)
  return `${url.pathname}${url.search}${url.hash}`
}

/**
 * Mobile: mở như một trang riêng, có địa chỉ `?xem=<slug>` nên nút back của máy
 * cũng quay về /tadv. Tablet/desktop: chỉ là hộp thoại, không đổi địa chỉ.
 */
export function useTadvInfoPage(slug: string) {
  const [mobile, setMobile] = useState(matchesMobile)
  const [open, setOpen] = useState(() => readSlug() === slug)

  useEffect(() => {
    const query = window.matchMedia?.(MOBILE_QUERY)
    const onChange = () => setMobile(matchesMobile())
    query?.addEventListener("change", onChange)
    return () => query?.removeEventListener("change", onChange)
  }, [])

  useEffect(() => {
    const onPopState = () => setOpen(readSlug() === slug)
    window.addEventListener("popstate", onPopState)
    return () => window.removeEventListener("popstate", onPopState)
  }, [slug])

  const openPage = useCallback(() => {
    if (matchesMobile()) window.history.pushState({ tadvInfo: true }, "", urlWithSlug(slug))
    setOpen(true)
  }, [slug])

  const closePage = useCallback(() => {
    setOpen(false)
    if (readSlug() !== slug) return
    // Mở từ /tadv thì lùi lại; vào thẳng bằng đường dẫn thì chỉ bỏ tham số.
    if (window.history.state?.tadvInfo) window.history.back()
    else window.history.replaceState(null, "", urlWithSlug(null))
  }, [slug])

  return { mobile, open, openPage, closePage }
}

/** Trang phủ kín màn hình trên mobile, thanh đầu giống /dashboard/notifications. */
export function TadvInfoPage({
  lang,
  open,
  onClose,
  title,
  heading,
  footer,
  children,
}: {
  lang: Language
  open: boolean
  onClose: () => void
  /** Tên đầy đủ cho trình đọc màn hình. */
  title: string
  /** Tên ngắn trên thanh đầu trang. */
  heading: string
  /** Nút chính, luôn nằm ở đáy màn hình. */
  footer?: ReactNode
  children: ReactNode
}) {
  const back = lang === "vi" ? "Quay lại trang TADV" : "Back to TADV"
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={title}
      closeLabel={lang === "vi" ? "Đóng trang" : "Close page"}
      className="z-[310] overflow-hidden p-0"
      panelClassName="m-0 flex h-dvh w-full max-w-none flex-col self-start bg-[#F6F7FB] text-[#100F3E] dark:bg-[#020617] dark:text-white"
    >
      <header className="shrink-0 bg-white/80 pt-[env(safe-area-inset-top)] dark:bg-[#18191A]/80">
        <div className="flex h-14 items-center gap-1 px-3 sm:h-16 sm:px-6">
          <button
            type="button"
            onClick={onClose}
            aria-label={back}
            title={lang === "vi" ? "Quay lại" : "Back"}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F0F2F5] text-[#050505] transition-colors hover:bg-[#E4E6EB] active:scale-95 dark:bg-[#3A3B3C] dark:text-[#E4E6EB] dark:hover:bg-[#4E4F50]"
          >
            <ArrowLeft className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
          </button>
          <h1 className="min-w-0 flex-1 text-center text-[27px]">
            <span className="name-logo">{heading}</span>
          </h1>
          {/* Bằng bề rộng nút back để tiêu đề nằm giữa màn hình */}
          <span className="w-10 shrink-0" aria-hidden="true" />
        </div>
      </header>
      <div
        tabIndex={0}
        role="region"
        aria-label={title}
        className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-3 pb-[calc(24px+env(safe-area-inset-bottom))] pt-4 outline-none min-[380px]:px-4 sm:px-6"
      >
        {children}
      </div>
      {footer ? (
        <footer className="shrink-0 border-t border-slate-200 bg-white px-3 pb-[calc(16px+env(safe-area-inset-bottom))] pt-3 dark:border-white/10 dark:bg-slate-900 min-[380px]:px-4 sm:px-6">
          {footer}
        </footer>
      ) : null}
    </Dialog>
  )
}
