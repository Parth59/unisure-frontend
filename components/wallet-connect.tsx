"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useWeb3 } from "@/contexts/web3-context"
import { useENS } from "@/hooks/use-ens"
import { ensService } from "@/lib/ens"
import { Wallet, LogOut, Loader2, Shield } from "lucide-react"

export function WalletConnect() {
  const { address, isConnected, connectWallet, disconnectWallet, isLoading, error, chainId } = useWeb3()
  const { ensName, isLoading: ensLoading } = useENS(address, chainId || undefined)

  if (isLoading) {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardContent className="flex items-center justify-center p-6">
          <Loader2 className="h-6 w-6 animate-spin" />
          <span className="ml-2">Loading wallet...</span>
        </CardContent>
      </Card>
    )
  }

  if (isConnected && address) {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-green-600" />
            Wallet Connected
          </CardTitle>
          {chainId && (
            <div className="flex items-center space-x-1 px-2 py-1 bg-gray-100 rounded-full self-start">
              <div className={`w-2 h-2 rounded-full ${chainId === 8453 ? (ensService.isBaseNamesEnabled() ? 'bg-purple-500' : 'bg-orange-500') : 'bg-green-500'}`}></div>
              <span className="text-xs text-gray-600 font-medium">
                {ensService.getNetworkName(chainId)}
                {chainId === 8453 && (
                  <span className="ml-1 text-orange-600">
                    {ensService.isBaseNamesEnabled() ? "(BaseNames)" : "(BaseNames not configured)"}
                  </span>
                )}
              </span>
            </div>
          )}
          <CardDescription>
            Connected to{" "}
            {ensLoading ? (
              <span className="inline-flex items-center">
                <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-blue-600 mr-2"></div>
                Resolving...
              </span>
            ) : (
              <span className="flex items-center">
                {ensName}
                {ensName && ensName.endsWith('.eth') && (
                  <span className="ml-1 text-xs text-blue-600 bg-blue-100 px-1.5 py-0.5 rounded-full">ENS</span>
                )}
                {ensName && ensService.isBaseName(ensName) && chainId === 8453 && (
                  <span className="ml-1 text-xs text-purple-600 bg-purple-100 px-1.5 py-0.5 rounded-full">BaseName</span>
                )}
                {!ensName && `${address.slice(0, 6)}...${address.slice(-4)}`}
              </span>
            )}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button
            onClick={disconnectWallet}
            variant="outline"
            className="w-full bg-transparent hover:bg-red-50 hover:border-red-200"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Disconnect & Clear Session
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wallet className="h-5 w-5" />
          Connect Your Wallet
        </CardTitle>
        <CardDescription>
          Connect your MetaMask wallet to access the insurance claims dashboard. You'll be prompted to select which
          account to use.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        <Button onClick={connectWallet} className="w-full" disabled={isLoading}>
          {isLoading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Wallet className="h-4 w-4 mr-2" />}
          Select & Connect MetaMask
        </Button>
      </CardContent>
    </Card>
  )
}
