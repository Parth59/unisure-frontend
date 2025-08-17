interface SessionData {
  address: string
  chainId: number
  connectedAt: number
  lastActivity: number
}

const SESSION_KEY = "web3_session"
const SESSION_TIMEOUT = 24 * 60 * 60 * 1000 // 24 hours in milliseconds

export class SessionStorage {
  static saveSession(address: string, chainId: number): void {
    const sessionData: SessionData = {
      address,
      chainId,
      connectedAt: Date.now(),
      lastActivity: Date.now(),
    }

    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify(sessionData))
    } catch (error) {
      console.warn("Failed to save session to localStorage:", error)
    }
  }

  static getSession(): SessionData | null {
    try {
      const stored = localStorage.getItem(SESSION_KEY)
      if (!stored) return null

      const sessionData: SessionData = JSON.parse(stored)

      // Check if session has expired
      if (Date.now() - sessionData.lastActivity > SESSION_TIMEOUT) {
        this.clearSession()
        return null
      }

      return sessionData
    } catch (error) {
      console.warn("Failed to retrieve session from localStorage:", error)
      this.clearSession()
      return null
    }
  }

  static updateActivity(): void {
    try {
      const stored = localStorage.getItem(SESSION_KEY)
      if (!stored) return

      const sessionData: SessionData = JSON.parse(stored)
      sessionData.lastActivity = Date.now()
      localStorage.setItem(SESSION_KEY, JSON.stringify(sessionData))
    } catch (error) {
      console.warn("Failed to update session activity:", error)
    }
  }

  static clearSession(): void {
    try {
      localStorage.removeItem(SESSION_KEY)
    } catch (error) {
      console.warn("Failed to clear session from localStorage:", error)
    }
  }

  static isSessionValid(): boolean {
    const session = this.getSession()
    return session !== null
  }
}
