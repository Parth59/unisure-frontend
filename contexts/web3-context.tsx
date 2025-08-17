"use client"

import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from "react"
import { web3Service, type WalletState } from "@/lib/web3"
import { SessionStorage } from "@/lib/session-storage"

interface Web3ContextType extends WalletState {
  connectWallet: () => Promise<void>
  disconnectWallet: () => Promise<void>
  isLoading: boolean
  error: string | null
  sessionExpiry: number | null
  refreshSession: () => Promise<void>
}

const Web3Context = createContext<Web3ContextType | undefined>(undefined)

export function Web3Provider({ children }: { children: ReactNode }) {
  const [walletState, setWalletState] = useState<WalletState>({
    address: null,
    isConnected: false,
    chainId: null,
  })
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [sessionExpiry, setSessionExpiry] = useState<number | null>(null)

  const refreshSession = useCallback(async () => {
    try {
      const session = SessionStorage.getSession()
      if (!session) {
        setWalletState({
          address: null,
          isConnected: false,
          chainId: null,
        })
        setSessionExpiry(null)
        return
      }

      // Verify the session is still valid with the wallet
      const currentState = await web3Service.getWalletState()

      if (currentState.isConnected && currentState.address === session.address) {
        setWalletState(currentState)
        setSessionExpiry(session.lastActivity + 24 * 60 * 60 * 1000) // 24 hours from last activity
        SessionStorage.updateActivity()
      } else {
        // Session is invalid, clear it
        SessionStorage.clearSession()
        setWalletState({
          address: null,
          isConnected: false,
          chainId: null,
        })
        setSessionExpiry(null)
      }
    } catch (err) {
      console.error("Failed to refresh session:", err)
      SessionStorage.clearSession()
      setWalletState({
        address: null,
        isConnected: false,
        chainId: null,
      })
      setSessionExpiry(null)
    }
  }, [])

  const connectWallet = async () => {
    try {
      setIsLoading(true)
      setError(null)

      SessionStorage.clearSession()

      const state = await web3Service.connectWallet()
      setWalletState(state)

      if (state.address && state.chainId) {
        SessionStorage.saveSession(state.address, state.chainId)
        setSessionExpiry(Date.now() + 24 * 60 * 60 * 1000) // 24 hours from now
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to connect wallet")
    } finally {
      setIsLoading(false)
    }
  }

  const disconnectWallet = async () => {
    try {
      await web3Service.disconnectWallet()
      SessionStorage.clearSession()
      setWalletState({
        address: null,
        isConnected: false,
        chainId: null,
      })
      setSessionExpiry(null)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to disconnect wallet")
    }
  }

  useEffect(() => {
    const initializeSession = async () => {
      try {
        await refreshSession()
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to initialize session")
      } finally {
        setIsLoading(false)
      }
    }

    initializeSession()
  }, [refreshSession])

  useEffect(() => {
    if (!walletState.isConnected) return

    const activityEvents = ["mousedown", "mousemove", "keypress", "scroll", "touchstart", "click"]

    const updateActivity = () => {
      if (walletState.isConnected) {
        SessionStorage.updateActivity()
      }
    }

    // Update activity on user interaction
    activityEvents.forEach((event) => {
      document.addEventListener(event, updateActivity, true)
    })

    // Check session validity every minute
    const sessionCheckInterval = setInterval(() => {
      if (!SessionStorage.isSessionValid()) {
        disconnectWallet()
      }
    }, 60000) // Check every minute

    return () => {
      activityEvents.forEach((event) => {
        document.removeEventListener(event, updateActivity, true)
      })
      clearInterval(sessionCheckInterval)
    }
  }, [walletState.isConnected])

  useEffect(() => {
    if (typeof window === "undefined" || !window.ethereum) return

    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length === 0) {
        // User disconnected from wallet
        SessionStorage.clearSession()
        setWalletState({
          address: null,
          isConnected: false,
          chainId: null,
        })
        setSessionExpiry(null)
      } else if (accounts[0] !== walletState.address) {
        // User switched accounts
        setWalletState((prev) => ({
          ...prev,
          address: accounts[0],
          isConnected: true,
        }))

        // Update session with new address
        if (walletState.chainId) {
          SessionStorage.saveSession(accounts[0], walletState.chainId)
        }
      }
    }

    const handleChainChanged = (chainId: string) => {
      const newChainId = Number.parseInt(chainId, 16)
      setWalletState((prev) => ({
        ...prev,
        chainId: newChainId,
      }))

      // Update session with new chain ID
      if (walletState.address) {
        SessionStorage.saveSession(walletState.address, newChainId)
      }
    }

    const handleDisconnect = () => {
      SessionStorage.clearSession()
      setWalletState({
        address: null,
        isConnected: false,
        chainId: null,
      })
      setSessionExpiry(null)
    }

    window.ethereum.on("accountsChanged", handleAccountsChanged)
    window.ethereum.on("chainChanged", handleChainChanged)
    window.ethereum.on("disconnect", handleDisconnect)

    return () => {
      window.ethereum?.removeListener("accountsChanged", handleAccountsChanged)
      window.ethereum?.removeListener("chainChanged", handleChainChanged)
      window.ethereum?.removeListener("disconnect", handleDisconnect)
    }
  }, [walletState.address, walletState.chainId])

  return (
    <Web3Context.Provider
      value={{
        ...walletState,
        connectWallet,
        disconnectWallet,
        isLoading,
        error,
        sessionExpiry,
        refreshSession,
      }}
    >
      {children}
    </Web3Context.Provider>
  )
}

export function useWeb3() {
  const context = useContext(Web3Context)
  if (context === undefined) {
    throw new Error("useWeb3 must be used within a Web3Provider")
  }
  return context
}
