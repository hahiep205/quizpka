import { QuestionBankDataError } from "@/features/quiz/lib/questionBankSchema"
import { supabase } from "@/lib/supabase"
import { FunctionsHttpError } from "@supabase/supabase-js"

/** Extract the server-sent reason (e.g. "Purchase required") instead of the
 *  generic "Edge Function returned a non-2xx status code", mirroring quizSessionApi. */
async function paidBankErrorMessage(error: unknown): Promise<string> {
  if (error instanceof FunctionsHttpError) {
    try {
      const payload = await error.context.clone().json() as { error?: unknown; message?: unknown }
      if (typeof payload.error === "string" && payload.error) return payload.error
      if (typeof payload.message === "string" && payload.message) return payload.message
    } catch {
      // Fall through to the generic SDK message.
    }
  }
  return error instanceof Error ? error.message : String(error)
}

const paidBankCache = new Map<string, unknown>()
const paidBankInFlight = new Map<string, Promise<unknown>>()

/** Fetches a purchased bank through the entitlement-checked edge function. */
export async function loadPaidBank(examId: string, subjectId: string): Promise<unknown> {
  const key = `${subjectId}:${examId}`
  const cached = paidBankCache.get(key)
  if (cached) return cached
  const existing = paidBankInFlight.get(key)
  if (existing) return existing
  const request = supabase.functions.invoke("get-paid-question-bank", { body: { examId, subjectId } })
    .then(async ({ data, error }) => {
      if (error) throw new QuestionBankDataError(examId, await paidBankErrorMessage(error))
      let payload: unknown = data
      if (typeof payload === "string") {
        try {
          payload = JSON.parse(payload)
        } catch {
          throw new QuestionBankDataError(examId, "response is not valid JSON")
        }
      }
      paidBankCache.set(key, payload)
      return payload
    })
    .finally(() => paidBankInFlight.delete(key))
  paidBankInFlight.set(key, request)
  return request
}
