const POST_LOGIN_TADV_MODAL_KEY = "quizpka:post-login-tadv-modal"

export function markPostLoginTadvModalPending(): void {
  try {
    sessionStorage.setItem(POST_LOGIN_TADV_MODAL_KEY, "1")
  } catch {
    // Ignore storage restrictions.
  }
}

export function hasPendingPostLoginTadvModal(): boolean {
  try {
    return sessionStorage.getItem(POST_LOGIN_TADV_MODAL_KEY) === "1"
  } catch {
    return false
  }
}

export function consumePostLoginTadvModalPending(): boolean {
  try {
    const pending = sessionStorage.getItem(POST_LOGIN_TADV_MODAL_KEY) === "1"
    if (pending) sessionStorage.removeItem(POST_LOGIN_TADV_MODAL_KEY)
    return pending
  } catch {
    return false
  }
}

export function clearPostLoginTadvModalPending(): void {
  try {
    sessionStorage.removeItem(POST_LOGIN_TADV_MODAL_KEY)
  } catch {
    // Ignore storage restrictions.
  }
}
