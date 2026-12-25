const STORAGE_PREFIX = "quizpka-tadv-theory-read-v1"

export function readLearnedTopics(userId?: string): string[] {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem(`${STORAGE_PREFIX}:${userId ?? "guest"}`)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : []
  } catch {
    return []
  }
}

export function writeLearnedTopics(ids: string[], userId?: string) {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(`${STORAGE_PREFIX}:${userId ?? "guest"}`, JSON.stringify(ids))
  } catch {
    /* noop */
  }
}
