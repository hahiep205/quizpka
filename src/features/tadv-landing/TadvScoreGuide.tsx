import { Award, BookOpen, ChevronRight, CircleCheck, GraduationCap, X } from "lucide-react"
import { Dialog } from "@/components/ui/dialog"
import { R2_PUBLIC_BASE } from "@/lib/mediaUrl"
import { cn } from "@/lib/utils"
import type { Language } from "@/shared/types/app"
import { TadvInfoPage, useTadvInfoPage } from "./TadvInfoPage"
import { tadvCardClass, tadvInfoCardClass } from "./tadvStyles"

export function TadvScoreGuide({ lang }: { lang: Language }) {
  const { mobile, open, openPage, closePage: close } = useTadvInfoPage("diem-qua-mon")
  const vi = lang === "vi"
  const title = vi ? "Bạn cần ít nhất bao nhiêu điểm để qua TADV?" : "What score do you need to pass TADV?"
  const firstAttempt = (
    <strong className="font-extrabold text-red-600 dark:text-red-400">
      {vi ? "Nếu ở lần thi TADV ĐẦU TIÊN" : "On your FIRST TADV attempt"}
    </strong>
  )

  const rules = [
    {
      Icon: CircleCheck,
      tone: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-300",
      heading: vi ? "Điểm qua TADV" : "Passing score",
      body: (
        <>
          {vi ? "Bắt đầu từ năm nay, cần tối thiểu " : "Starting this year, you need at least "}
          <strong className="font-black">{vi ? "3 điểm" : "3 points"}</strong>
          {vi ? " để qua TADV." : " to pass TADV."}
        </>
      ),
    },
    {
      Icon: GraduationCap,
      tone: "bg-sky-50 text-sky-500 dark:bg-sky-500/10 dark:text-sky-300",
      heading: vi ? "Miễn Tiếng Anh 1" : "English 1 exemption",
      body: (
        <>
          {firstAttempt}{vi ? ", bạn đạt từ " : ", a score of "}
          <strong>6–8.4</strong>
          {vi ? " điểm thì được miễn học phần Tiếng Anh 1." : " exempts you from English 1."}
        </>
      ),
    },
    {
      Icon: Award,
      tone: "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-300",
      heading: vi ? "Miễn Tiếng Anh 1 và 2" : "English 1 and 2 exemption",
      body: (
        <>
          {firstAttempt}{vi ? ", bạn đạt từ " : ", a score of "}
          <strong>8.5–10</strong>
          {vi ? " điểm thì được miễn học phần Tiếng Anh 1 và Tiếng Anh 2." : " exempts you from English 1 and English 2."}
        </>
      ),
    },
    {
      Icon: BookOpen,
      tone: "bg-violet-50 text-violet-500 dark:bg-violet-500/10 dark:text-violet-300",
      heading: vi ? "Tiếng Anh bổ trợ" : "Supplementary English",
      body: vi ? "Tiếng Anh bổ trợ không bắt buộc." : "Supplementary English is optional.",
    },
  ]
  const noticeImage = (
    <img
      src={`${R2_PUBLIC_BASE}/848540793_122198254472790855_8082071924249849135_n.jpg`}
      alt={vi ? "Thông tin về điểm thi TADV và miễn học phần Tiếng Anh" : "TADV scores and English course exemptions"}
      className={cn("block h-auto w-full border-slate-200 dark:border-white/10", mobile ? "rounded-[16px] border-2" : "rounded-xl border")}
    />
  )

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={openPage}
        className={cn(tadvCardClass, "tadv-track-card group flex h-full w-full items-center gap-3.5 p-3.5 text-left sm:gap-4 sm:p-4")}
      >
        <span className="grid h-16 w-16 shrink-0 place-items-center rounded-[14px] bg-sky-50 text-sky-600 dark:bg-sky-400/10 dark:text-sky-300 sm:h-20 sm:w-20">
          <GraduationCap className="h-10 w-10 transition-transform group-hover:scale-105" aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-base font-black leading-snug tracking-[-0.02em] text-[#100F3E] dark:text-white sm:text-lg">
            {title}
          </span>
          <span className="mt-0.5 block text-[13px] font-semibold text-slate-500 dark:text-slate-300">
            {vi ? "Điểm qua môn và điều kiện miễn học phần" : "Passing score and course exemptions"}
          </span>
        </span>
        <ChevronRight className="h-5 w-5 shrink-0 text-slate-400 group-hover:text-sky-500" aria-hidden="true" />
      </button>
      {mobile ? (
        <TadvInfoPage lang={lang} open={open} onClose={close} title={title} heading={vi ? "Điểm qua môn" : "Passing score"}>
          {rules.map(({ Icon, tone, heading, body }) => (
            <article key={heading} className={cn(tadvInfoCardClass, "flex items-start gap-3")}>
              <span className={cn("mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl", tone)}>
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="text-sm font-black leading-5">{heading}</h2>
                <p className="mt-1 text-sm font-semibold leading-6 text-slate-600 dark:text-slate-300">{body}</p>
              </div>
            </article>
          ))}
          {noticeImage}
        </TadvInfoPage>
      ) : (
      <Dialog
        open={open}
        onClose={close}
        title={title}
        closeLabel={vi ? "Đóng hộp thoại" : "Dismiss dialog"}
        panelClassName="lp-modal-frame max-w-2xl rounded-2xl bg-white text-[#100F3E] shadow-xl dark:bg-slate-900 dark:text-white"
      >
        <header className="flex shrink-0 items-center justify-between gap-2 border-b border-slate-200 px-4 py-3 dark:border-white/10">
          <h2 className="text-base font-black leading-snug sm:text-lg">{title}</h2>
          <button type="button" aria-label={vi ? "Đóng cửa sổ" : "Dismiss"} onClick={close} className="grid h-10 w-10 shrink-0 place-items-center rounded-xl hover:bg-slate-100 dark:hover:bg-white/10">
            <X className="h-5 w-5" />
          </button>
        </header>
        <div className="lp-modal-body space-y-4" tabIndex={0}>
          <ul className="list-disc space-y-3 pl-5 text-[15px] font-medium leading-6 marker:text-sky-500">
            {rules.map(({ heading, body }) => <li key={heading}>{body}</li>)}
          </ul>
          {noticeImage}
        </div>
        <footer className="grid shrink-0 grid-cols-2 gap-3 border-t border-slate-200 p-3 dark:border-white/10 sm:p-4">
          <button type="button" className="lp-btn lp-btn--primary" onClick={close}>OK</button>
          <button type="button" className="lp-btn lp-btn--secondary" onClick={close}>{vi ? "Đóng" : "Close"}</button>
        </footer>
      </Dialog>
      )}
    </>
  )
}
