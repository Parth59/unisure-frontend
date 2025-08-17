"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TrendingUp, TrendingDown, Eye, ArrowUpRight, ArrowDownLeft } from "lucide-react"

export function RecentTransactions() {
  // Mock data based on LiquidityEvent struct
  const transactions = [
    {
      id: "TXN-2024-001",
      isAdd: true,
      amountA: "1000000000000000000", // 1 ETH in wei
      amountB: "2000000000000000000000", // 2000 USDC in wei (assuming 18 decimals)
      priceA: "2000000000000000000000", // $2000 per ETH (scaled 1e18)
      priceB: "1000000000000000000", // $1 per USDC (scaled 1e18)
      timestamp: 1705276800, // Unix timestamp
      tokenASymbol: "ETH",
      tokenBSymbol: "USDC",
    },
    {
      id: "TXN-2024-002",
      isAdd: false,
      amountA: "500000000000000000", // 0.5 ETH in wei
      amountB: "1000000000000000000000", // 1000 USDC in wei
      priceA: "2100000000000000000000", // $2100 per ETH
      priceB: "1000000000000000000", // $1 per USDC
      timestamp: 1705190400,
      tokenASymbol: "ETH",
      tokenBSymbol: "USDC",
    },
    {
      id: "TXN-2024-003",
      isAdd: true,
      amountA: "2000000000000000000", // 2 ETH in wei
      amountB: "4000000000000000000000", // 4000 USDC in wei
      priceA: "1950000000000000000000", // $1950 per ETH
      priceB: "1000000000000000000", // $1 per USDC
      timestamp: 1705104000,
      tokenASymbol: "ETH",
      tokenBSymbol: "USDC",
    },
    {
      id: "TXN-2024-004",
      isAdd: false,
      amountA: "300000000000000000", // 0.3 ETH in wei
      amountB: "600000000000000000000", // 600 USDC in wei
      priceA: "2050000000000000000000", // $2050 per ETH
      priceB: "1000000000000000000", // $1 per USDC
      timestamp: 1705017600,
      tokenASymbol: "ETH",
      tokenBSymbol: "USDC",
    },
  ]

  const formatAmount = (amount: string, decimals: number = 18) => {
    const num = parseFloat(amount) / Math.pow(10, decimals)
    return num.toFixed(4)
  }

  const formatPrice = (price: string, decimals: number = 18) => {
    const num = parseFloat(price) / Math.pow(10, decimals)
    return `$${num.toFixed(2)}`
  }

  const formatTimestamp = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleDateString()
  }

  const getTransactionIcon = (isAdd: boolean) => {
    return isAdd ? (
      <div className="p-2 bg-green-100 rounded-full">
        <ArrowUpRight className="h-4 w-4 text-green-600" />
      </div>
    ) : (
      <div className="p-2 bg-red-100 rounded-full">
        <ArrowDownLeft className="h-4 w-4 text-red-600" />
      </div>
    )
  }

  const getTransactionType = (isAdd: boolean) => {
    return isAdd ? "Add Liquidity" : "Remove Liquidity"
  }

  const getTransactionColor = (isAdd: boolean) => {
    return isAdd ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Recent Transactions</CardTitle>
            <CardDescription>Latest liquidity pool transactions</CardDescription>
          </div>
          <Button variant="outline" size="sm">
            View All
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {transactions.map((tx) => (
            <div
              key={tx.id}
              className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center space-x-4">
                {getTransactionIcon(tx.isAdd)}
                <div>
                  <div className="flex items-center space-x-2">
                    <p className="font-medium text-sm">{tx.id}</p>
                    <Badge variant="secondary" className={getTransactionColor(tx.isAdd)}>
                      {getTransactionType(tx.isAdd)}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600">
                    {formatAmount(tx.amountA, 18)} {tx.tokenASymbol} • {formatAmount(tx.amountB, 18)} {tx.tokenBSymbol}
                  </p>
                  <p className="text-xs text-gray-500">
                    {formatTimestamp(tx.timestamp)} • {formatPrice(tx.priceA)}/{tx.tokenASymbol}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <div className="text-right">
                  <p className="font-semibold text-sm">
                    {formatAmount(tx.amountA, 18)} {tx.tokenASymbol}
                  </p>
                  <p className="text-xs text-gray-500">
                    {formatAmount(tx.amountB, 18)} {tx.tokenBSymbol}
                  </p>
                </div>
                <Button variant="ghost" size="sm">
                  <Eye className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
