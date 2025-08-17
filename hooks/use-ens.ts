import { useState, useEffect } from "react"
import { ensService } from "@/lib/ens"

export function useENS(address: string | null, chainId?: number) {
  const [ensName, setEnsName] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!address) {
      setEnsName(null)
      return
    }

    console.log("useENS hook: address changed to:", address, "chainId:", chainId)

    const resolveENS = async () => {
      setIsLoading(true)
      setError(null)
      
      try {
        console.log("Calling ensService.resolveENSName with:", address, chainId)
        const resolvedName = await ensService.resolveENSName(address, chainId)
        console.log("ENS resolution completed:", resolvedName)
        setEnsName(resolvedName)
      } catch (err) {
        console.error("ENS resolution error:", err)
        setError(err instanceof Error ? err.message : "Failed to resolve ENS name")
        // Fallback to formatted address
        setEnsName(`${address.slice(0, 6)}...${address.slice(-4)}`)
      } finally {
        setIsLoading(false)
      }
    }

    resolveENS()
  }, [address, chainId])

  return {
    ensName,
    isLoading,
    error,
    isENS: ensName && ensName.endsWith('.eth')
  }
}
