"use client"

import { useEffect, useState } from "react"
import { useWeb3 } from "@/contexts/web3-context"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Clock, RefreshCw } from "lucide-react"

export function SessionStatus() {
  const { isConnected, sessionExpiry, refreshSession } = useWeb3()
  const [timeRemaining, setTimeRemaining] = useState<string>("")
  const [showWarning, setShowWarning] = useState(false)

  useEffect(() => {
    if (!isConnected || !sessionExpiry) {
      setTimeRemaining("")
      setShowWarning(false)
      return
    }

    const updateTimer = () => {
      const now = Date.now()
      const remaining = sessionExpiry - now

      if (remaining <= 0) {
        setTimeRemaining("Session expired")
        setShowWarning(true)
        return
      }

      const hours = Math.floor(remaining / (1000 * 60 * 60))
      const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60))

      setTimeRemaining(`${hours}h ${minutes}m`)

      // Show warning when less than 1 hour remaining
      setShowWarning(remaining < 60 * 60 * 1000)
    }

    updateTimer()
    const interval = setInterval(updateTimer, 60000) // Update every minute

    return () => clearInterval(interval)
  }, [isConnected, sessionExpiry])

  if (!isConnected || !sessionExpiry) {
    return null
  }

  if (showWarning) {
    return (
      <Alert className="mb-4">
        <Clock className="h-4 w-4" />
        <AlertDescription className="flex items-center justify-between">
          <span>
            {timeRemaining === "Session expired"
              ? "Your session has expired. Please reconnect your wallet."
              : `Your session will expire in ${timeRemaining}. Activity will extend your session.`}
          </span>
          <Button variant="outline" size="sm" onClick={refreshSession} className="ml-2 bg-transparent">
            <RefreshCw className="h-4 w-4 mr-1" />
            Refresh
          </Button>
        </AlertDescription>
      </Alert>
    )
  }

  return null
}
