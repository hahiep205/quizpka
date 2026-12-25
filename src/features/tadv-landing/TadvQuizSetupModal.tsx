import { useEffect, useId, useState, type ReactNode } from "react"
import { PickerModalShell } from "@/components/PickerModalShell"
import type { QuizSetupValues } from "@/components/QuizSetupModal"
import { Label } from "@/components/ui/label"
import type { ExamCatalogItem, Subject } from "@/data/subjects"
import { cn } from "@/lib/utils"
import type { Language } from "@/shared/types/app"

type TadvQuizMode = "practice" | "exam"
type TadvTimeOption = "unlimited" | "final60"

type Props = {
  open: boolean
  lang: Language
  exam: ExamCatalogItem | null
  subject: Subject | null
  onClose: () => void
  onStart: (setup: QuizSetupValues) => void
}

export function TadvQuizSetupModal({
  open,
  lang,
  exam,
  subject,
  onClose,
  onStart,
}: Props) {
  const titleId = useId()
  const [visible, setVisible] = useState(false)
  const [state, setState] = useState<"open" | "closed">("closed")
  const [mode, setMode] = useState<TadvQuizMode>("practice")
  const [timeOption, setTimeOption] = useState<TadvTimeOption>("final60")

  useEffect(() => {
    if (open && exam) {
      setMode("practice")
      setTimeOption("final60")
      setVisible(true)
      setState("open")
      return
    }
    if (!visible) return
    setState("closed")
    const timer = window.setTimeout(() => setVisible(false), 180)
    return () => window.clearTimeout(timer)
  }, [open, exam, visible])

  useEffect(() => {
    if (!open) return
    // Trang mobile bên dưới (TadvInfoPage) có thể đã khóa cuộn: để trang đó tự mở khóa.
    const locksScroll = document.body.style.overflow !== "hidden"
    if (locksScroll) document.body.style.overflow = "hidden"
    // Bắt trước ở pha capture để Escape chỉ đóng bảng này, không đóng cả trang bên dưới.
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      event.stopImmediatePropagation()
      onClose()
    }
    window.addEventListener("keydown", onKeyDown, true)
    return () => {
      if (locksScroll) document.body.style.overflow = ""
      window.removeEventListener("keydown", onKeyDown, true)
    }
  }, [open, onClose])

  if (!visible || !exam || !subject) return null

  const timed = timeOption !== "unlimited"
  const durationMinutes = timeOption === "final60" ? 60 : 0

  return (
    <PickerModalShell
      titleId={titleId}
      title={lang === "vi" ? "Cấu hình Quiz" : "Quiz Setup"}
      closeLabel={lang === "vi" ? "Đóng" : "Close"}
      state={state}
      onClose={onClose}
      className="z-[320]"
      footer={
        <>
          <button
            type="button"
            className="lp-btn lp-btn--secondary lp-btn--sm"
            onClick={onClose}
          >
            {lang === "vi" ? "Hủy" : "Cancel"}
          </button>
          <button
            type="button"
            className="lp-btn lp-btn--primary lp-btn--sm"
            onClick={() =>
              onStart({
                uiVariant: "basic",
                questionOrder: "original",
                answerOrder: "original",
                mode,
                timed,
                durationMinutes,
              })
            }
          >
            {lang === "vi" ? "Bắt đầu" : "Start"}
          </button>
        </>
      }
    >
      <div className="space-y-5">
        <OptionGroup label={lang === "vi" ? "Chế độ làm bài" : "Mode"}>
          <button
            type="button"
            className={cn(
              "lp-chip min-w-0 flex-1 whitespace-normal text-center leading-4",
              mode === "practice" && "is-active",
            )}
            onClick={() => setMode("practice")}
          >
            {lang === "vi" ? "Luyện tập" : "Practice"}
          </button>
          <button
            type="button"
            className={cn(
              "lp-chip min-w-0 flex-1 whitespace-normal text-center leading-4",
              mode === "exam" && "is-active",
            )}
            onClick={() => setMode("exam")}
          >
            {lang === "vi" ? "Thi thử" : "Mock Exam"}
          </button>
          <p className="lp-modal-desc basis-full">
            {mode === "practice"
              ? lang === "vi"
                ? "Hiện đúng/sai ngay sau khi chọn đáp án."
                : "Shows right/wrong feedback immediately after each answer."
              : lang === "vi"
                ? "Ẩn đáp án khi làm bài, chấm điểm sau khi nộp bài."
                : "Hides answers during the test and grades after submission."}
          </p>
        </OptionGroup>

        <OptionGroup label={lang === "vi" ? "Thời gian" : "Time limit"}>
          <button
            type="button"
            className={cn(
              "lp-chip min-w-0 flex-1 whitespace-normal text-center leading-4",
              timeOption === "unlimited" && "is-active",
            )}
            onClick={() => setTimeOption("unlimited")}
          >
            {lang === "vi" ? "Không giới hạn" : "Unlimited"}
          </button>
          <button
            type="button"
            className={cn(
              "lp-chip min-w-0 flex-1 whitespace-normal text-center leading-4",
              timeOption === "final60" && "is-active",
            )}
            onClick={() => setTimeOption("final60")}
          >
            {lang === "vi" ? "60 phút" : "60 mins"}
          </button>
        </OptionGroup>
      </div>
    </PickerModalShell>
  )
}

function OptionGroup({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  return (
    <div className="space-y-2.5">
      <Label className="lp-label">{label}</Label>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  )
}
