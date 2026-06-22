export type AuthMode = 'login' | 'signup'

export type AuthUser = {
  name: string
  email: string
  mode: AuthMode
}

const AUTH_STORAGE_KEY = 'realestateai-auth-user'
const AUTH_CHANGE_EVENT = 'realestateai-auth-change'

const notifyAuthChange = () => {
  window.dispatchEvent(new Event(AUTH_CHANGE_EVENT))
}

export const authStorage = {
  getUser(): AuthUser | null {
    const raw = window.localStorage.getItem(AUTH_STORAGE_KEY)

    if (!raw) {
      return null
    }

    try {
      return JSON.parse(raw) as AuthUser
    } catch {
      window.localStorage.removeItem(AUTH_STORAGE_KEY)
      return null
    }
  },

  setUser(user: AuthUser) {
    window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user))
    notifyAuthChange()
  },

  clearUser() {
    window.localStorage.removeItem(AUTH_STORAGE_KEY)
    notifyAuthChange()
  },
}

export { AUTH_CHANGE_EVENT }
