"use client"

import { useWeb3 } from "@/contexts/web3-context"
import { WalletConnect } from "@/components/wallet-connect"
import { SessionStatus } from "@/components/session-status"
import { DashboardLayout } from "@/components/dashboard-layout"
import { DashboardStats } from "@/components/dashboard-stats"
import { RecentTransactions } from "@/components/recent-transactions"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, FileText, TrendingUp, PlusCircle, Download } from "lucide-react"

export default function HomePage() {
  const { isConnected } = useWeb3()

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="w-full max-w-4xl">
          <div className="text-center mb-8">
            <Shield className="h-16 w-16 text-blue-600 mx-auto mb-4" />
                      <h1 className="text-4xl font-bold text-gray-900 mb-2">Liquidity Pool Dashboard</h1>
          <p className="text-xl text-gray-600">Monitor and track liquidity pool transactions in real-time</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardHeader>
                <Shield className="h-8 w-8 text-blue-600 mb-2" />
                <CardTitle>Secure Access</CardTitle>
                <CardDescription>Connect with your MetaMask wallet for secure authentication</CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <TrendingUp className="h-8 w-8 text-green-600 mb-2" />
                <CardTitle>Monitor Transactions</CardTitle>
                <CardDescription>Track liquidity pool additions and removals in real-time</CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <TrendingUp className="h-8 w-8 text-purple-600 mb-2" />
                <CardTitle>Price Analytics</CardTitle>
                <CardDescription>Monitor token prices and liquidity changes</CardDescription>
              </CardHeader>
            </Card>
          </div>

          <WalletConnect />
        </div>
      </div>
    )
  }

  return (
    <DashboardLayout>
      <div className="px-4 sm:px-6 lg:px-8 py-8">
        <SessionStatus />

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's an overview of your liquidity pool transactions.</p>
        </div>

        <div className="mb-8">
          <DashboardStats />
        </div>



        <div className="mb-8">
          <RecentTransactions />
        </div>
      </div>
    </DashboardLayout>
  )
}
