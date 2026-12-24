import { useEffect, useMemo, useState } from "react"
import type { QuizUiVariant } from "@/components/QuizSetupModal"
import { QuizSession } from "@/components/QuizSession"
import { TadvQuizSession } from "@/features/tadv-landing/TadvQuizSession"
import {
  clearPracticeSession,
  goHomeFromPractice,
  readMirroredPayload,
  readPracticeSession,
  type PracticeSessionPayload,
} from "@/lib/practiceSession"
import { getSubjectById, examCatalog } from "@/data/subjects"
import { useSubjectOverrides } from "@/hooks/useSubjectOverrides"
import { applySubjectDisplayOverrides, getSubjectDisplayName } from "@/features/admin/lib/subjectDisplay"
import { tadvExamOptions } from "@/data/tadvExams"
import { dsaiExamOptions } from "@/data/dsaiExams"
import { tadvPaidPartExamOptions } from "@/data/tadvPaidExams"
import { getToeicScopeOption } from "@/data/toeic"

type Lang = "en" | "vi"

const copy = {
  en: {
    missingTitle: "Practice session not found",
    missingDesc: "Please choose an exam set again from Documents.",
    back: "Back to documents",
    loading: "Preparing your quiz...",
  },
  vi: {
    missingTitle: "Không tìm thấy phiên luyện tập",
    missingDesc: "Vui lòng chọn lại bộ đề từ mục Tài liệu.",
    back: "Về tài liệu",
    loading: "Đang chuẩn bị bài làm...",
  },
} as const

export function PracticePage({ lang, uiVariant = "basic" }: { lang: Lang; uiVariant?: QuizUiVariant | "tadv" }) {
  const t = copy[lang]
  const [payload, setPayload] = useState<PracticeSessionPayload | null | undefined>(
    undefined
  )
  const displayOverrides = useSubjectOverrides()

  useEffect(() => {
    // sessionStorage dies with the tab — fall back to the localStorage mirror
    // so a closed + reopened tab can resume the in-progress attempt.
    setPayload(readPracticeSession() ?? readMirroredPayload())
  }, [])

  const exam = useMemo(() => {
    if (!payload) return null
    const found = applySubjectDisplayOverrides(examCatalog, displayOverrides).find((item) => item.id === payload.examId) ?? null
    if (found) {
      if (payload.toeicScope) {
        const opt = getToeicScopeOption(payload.toeicScope, payload.examId)
        if (opt) {
          return {
            ...found,
            questionCount: opt.count,
            durationMinutes: opt.durationMinutes,
            title: {
              en: `${found.title.en} - ${opt.label.en}`,
              vi: `${found.title.vi} - ${opt.label.vi}`,
            },
          }
        }
      }
      return found
    }
    const tadvOpt = tadvExamOptions.find((o) => o.id === payload.examId)
    if (tadvOpt) {
      const subj = getSubjectById(payload.subjectId)
      if (!subj) return null
      // Tên hiển thị theo exam catalog (giống card dashboard), không dùng tên
      // option (môn này chỉ có 1 đề catalog). Mô tả cũng vậy.
      const catalogExam = subj.exams[0]
      return {
        id: tadvOpt.id,
        type: "final" as const,
        year: 2026,
        questionCount: tadvOpt.questionCount ?? 50,
        durationMinutes: 60,
        title: catalogExam?.title ?? tadvOpt.title,
        description: catalogExam?.description ?? tadvOpt.description,
        questionBanks: tadvOpt.questionBanks,
        subjectId: subj.id,
        subjectCode: subj.code,
        subjectName: getSubjectDisplayName(subj, displayOverrides.get(subj.id)),
        category: subj.category,
      }
    }
    const dsaiOpt = dsaiExamOptions.find((o) => o.id === payload.examId)
    if (dsaiOpt) {
      const subj = getSubjectById(payload.subjectId)
      if (!subj) return null
      return {
        id: dsaiOpt.id,
        type: "final" as const,
        year: 2026,
        questionCount: dsaiOpt.questionCount,
        durationMinutes: dsaiOpt.durationMinutes,
        title: dsaiOpt.title,
        description: dsaiOpt.description,
        subjectId: subj.id,
        subjectCode: subj.code,
        subjectName: getSubjectDisplayName(subj, displayOverrides.get(subj.id)),
        category: subj.category,
      }
    }
    const tadvPaidPartOpt = tadvPaidPartExamOptions.find((o) => o.id === payload.examId)
    if (tadvPaidPartOpt) {
      const subj = getSubjectById(payload.subjectId)
      if (!subj) return null
      return {
        id: tadvPaidPartOpt.id,
        type: "final" as const,
        year: 2026,
        questionCount: tadvPaidPartOpt.questionCount,
        durationMinutes: tadvPaidPartOpt.durationMinutes,
        title: tadvPaidPartOpt.title,
        description: tadvPaidPartOpt.description,
        subjectId: subj.id,
        subjectCode: subj.code,
        subjectName: getSubjectDisplayName(subj, displayOverrides.get(subj.id)),
        category: subj.category,
      }
    }
    return null
  }, [displayOverrides, payload])

  const subject = useMemo(() => {
    if (!payload) return null
    const found = getSubjectById(payload.subjectId)
    if (!found) return null
    return { ...found, name: getSubjectDisplayName(found, displayOverrides.get(found.id)) }
  }, [displayOverrides, lang, payload])

  const isV2 = uiVariant === "v2"

  if (payload === undefined) {
    return (
      <div>
        <div className="mx-auto flex min-h-svh w-full max-w-[720px] items-center justify-center px-6">
          <p className={isV2 ? "text-[15px] font-semibold text-sky-200/80" : "lp-modal-desc text-[15px]"}>{t.loading}</p>
        </div>
      </div>
    )
  }

  if (!payload || !exam || !subject) {
    return (
      <div>
        <div className="mx-auto flex min-h-svh w-full max-w-[520px] flex-col items-center justify-center px-6 text-center">
          <h1 className={isV2 ? "text-[24px] font-bold text-white" : "lp-modal-title text-[24px]"}>{t.missingTitle}</h1>
          <p className={isV2 ? "mt-3 text-sm text-sky-200/75" : "lp-modal-desc mt-3"}>{t.missingDesc}</p>
          <button
            type="button"
            className="lp-btn lp-btn--primary lp-btn--sm mt-6"
            onClick={goHomeFromPractice}
          >
            {t.back}
          </button>
        </div>
      </div>
    )
  }

  const SessionComponent = uiVariant === "tadv" ? TadvQuizSession : QuizSession

  return (
    <div>
      <div className={isV2 ? "relative flex min-h-svh flex-col" : "relative flex min-h-svh flex-col pt-4"}>
        <SessionComponent
          lang={payload.lang ?? lang}
          subject={subject}
          exam={exam}
          setup={payload.setup}
          uiVariant={uiVariant === "tadv" ? "basic" : uiVariant}
          chapterId={payload.chapterId ?? undefined}
          toeicScope={payload.toeicScope}
          questionIds={payload.questionIds}
          retryOfHistoryId={payload.retryOfHistoryId}
          retryNumber={payload.retryNumber}
          onExit={() => {
            clearPracticeSession()
            goHomeFromPractice()
          }}
        />
      </div>
    </div>
  )
}
