import type { ReactNode } from "react"
import { X } from "lucide-react"
import { Dialog } from "@/components/ui/dialog"
import type { Language } from "@/shared/types/app"

/** Ngăn kéo bên trái trên điện thoại, mở bằng nút menu ở đầu trang (Lộ trình, Lý thuyết). */
export function TadvMobileDrawer({
  open,
  onClose,
  lang,
  title,
  summary,
  children,
}: {
  open: boolean
  onClose: () => void
  lang: Language
  title: string
  summary?: string
  children: ReactNode
}) {
  const closeLabel = lang === "vi" ? "Đóng menu" : "Close menu"
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={title}
      closeLabel={closeLabel}
      className="z-[310] items-stretch justify-start overflow-hidden p-0 md:hidden"
      panelClassName="tadv-drawer tadv-font-scope m-0 flex h-full w-[min(320px,86vw)] flex-col bg-white pt-[env(safe-area-inset-top)] text-[#100F3E] shadow-[4px_0_24px_rgba(16,15,62,0.18)] dark:bg-slate-900 dark:text-white"
    >
      <div className="flex shrink-0 items-center justify-between gap-3 border-b-2 border-[#E5E5E5] px-4 py-3 dark:border-white/10">
        <div className="min-w-0" aria-hidden="true">
          <p className="truncate text-[17px] font-black tracking-[-0.02em]">{title}</p>
          {summary ? (
            <p className="text-[12.5px] font-bold text-[#129BDC] dark:text-sky-300">{summary}</p>
          ) : null}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F0F2F5] text-[#100F3E] dark:bg-[#3A3B3C] dark:text-[#E4E6EB]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
      <nav
        aria-label={title}
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-3 pb-[calc(16px+env(safe-area-inset-bottom))] dark:[color-scheme:dark]"
      >
        {children}
      </nav>
    </Dialog>
  )
}
