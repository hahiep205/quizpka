import { ArrowRight, CheckCircle2, Clock3, FileText, Lock } from "lucide-react"
import type { Language } from "@/shared/types/app"

export function TadvPracticeBundleCard({
  lang,
  hasPaidAccess,
  completedPaidSetsCount = 0,
  actionLabel,
  onOpenPaid,
}: {
  lang: Language
  hasPaidAccess: boolean
  completedPaidSetsCount?: number
  actionLabel: string
  onOpenPaid: () => void
}) {
  return (
    <article className="group relative flex flex-col justify-center overflow-hidden rounded-[20px] bg-gradient-to-br from-[#1CB0F6] via-[#1593d6] to-[#0B5ED7] text-white shadow-[0_4px_0_#0b6cb8] transition-transform hover:-translate-y-0.5 dark:shadow-[0_4px_0_rgba(0,0,0,0.45)]">
      <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-14 h-44 w-44 rounded-full bg-white/15" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-16 right-24 h-40 w-40 rounded-full bg-white/10" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-8 -bottom-10 h-28 w-28 rounded-full bg-white/10" />

      <div className="relative p-4 pl-5 sm:p-6 sm:pl-7">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-6">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-white/15 text-white sm:h-12 sm:w-12">
                {hasPaidAccess ? (
                  <CheckCircle2 className="h-6 w-6" strokeWidth={2.5} aria-hidden="true" />
                ) : (
                  <Lock className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
                )}
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.06em] text-white">
                    {hasPaidAccess
                      ? lang === "vi"
                        ? "Đã mở khóa"
                        : "Unlocked"
                      : lang === "vi"
                        ? "Bộ đề luyện tập"
                        : "Practice Bundle"}
                  </span>
                  {completedPaidSetsCount > 0 ? (
                    <span className="inline-flex rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-black text-white">
                      {completedPaidSetsCount}/8 {lang === "vi" ? "đã làm" : "done"}
                    </span>
                  ) : null}
                </div>
              </div>
            </div>

            <h3 className="mt-4 text-lg font-black leading-7 tracking-[-0.02em] text-white sm:text-xl">
              {lang === "vi"
                ? "8 Bộ đề quiz ôn tập Tiếng Anh đầu vào mới"
                : "8 Equivalent TADV Practice Sets"}
            </h3>
            <p className="mt-1.5 line-clamp-2 text-sm font-semibold leading-6 text-white/80">
              {lang === "vi"
                ? "Gồm 8 bộ đề ôn tập có độ khó tương đương với đề thi mẫu của trường, mỗi đề có 50 câu Nghe và Đọc giống hệt theo cấu trúc đề thi mẫu của trường. Dùng để ôn tập, tham khảo."
                : "8 practice sets matching the official Phenikaa placement exam (50 Listening & Reading questions each)."}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-[10px] bg-white/15 px-3 py-2 text-xs font-extrabold text-white">
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                400 {lang === "vi" ? "câu hỏi" : "questions"}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-[10px] bg-white/15 px-3 py-2 text-xs font-extrabold text-white">
                <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                60 {lang === "vi" ? "phút" : "minutes"}
              </span>
            </div>
          </div>

          <div className="md:w-44 md:shrink-0">
            <button
              type="button"
              onClick={onOpenPaid}
              className="lp-btn lp-btn--secondary lp-btn--block min-h-11 shadow-[0_3px_0_rgba(0,0,0,0.25)] md:w-full"
            >
              <span>{actionLabel}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
            <p className="mt-2 hidden text-center text-[10px] font-bold text-white/75 md:block">
              {hasPaidAccess
                ? lang === "vi"
                  ? "Truy cập không giới hạn"
                  : "Unlimited access"
                : lang === "vi"
                  ? "Mở khóa trọn bộ 8 đề"
                  : "Unlock all 8 sets"}
            </p>
          </div>
        </div>
      </div>
    </article>
  )
}
