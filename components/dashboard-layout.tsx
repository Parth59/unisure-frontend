"use client"

import type React from "react"

import { useState } from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useWeb3 } from "@/contexts/web3-context"
import { useENS } from "@/hooks/use-ens"
import { ensService } from "@/lib/ens"
import { Shield, FileText, Home, PlusCircle, Settings, Bell, Menu, X, User, LogOut } from "lucide-react"

interface DashboardLayoutProps {
  children?: React.ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const pathname = usePathname()
  const { address, disconnectWallet, chainId } = useWeb3()
  const { ensName, isLoading: ensLoading } = useENS(address, chainId || undefined)

  const navigation = [
    { name: "Dashboard", href: "/", icon: Home },
    { name: "My Claims", href: "/claims", icon: FileText },
    { name: "Submit Claim", href: "/submit", icon: PlusCircle },
    { name: "Settings", href: "/settings", icon: Settings },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile sidebar */}
      <div className={`fixed inset-0 z-50 lg:hidden ${sidebarOpen ? "block" : "hidden"}`}>
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setSidebarOpen(false)} />
        <div className="fixed inset-y-0 left-0 flex w-64 flex-col bg-white">
          <div className="flex h-16 items-center justify-between px-4 border-b">
            <div className="flex items-center">
              <Shield className="h-8 w-8 text-blue-600 mr-2" />
              <span className="text-lg font-semibold">InsureClaim</span>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setSidebarOpen(false)}>
              <X className="h-5 w-5" />
            </Button>
          </div>
          <nav className="flex-1 px-4 py-4 space-y-2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  pathname === item.href ? "bg-blue-100 text-blue-700" : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`}
              >
                <item.icon className="h-5 w-5 mr-3" />
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col">
        <div className="flex flex-col flex-grow bg-white border-r border-gray-200">
          <div className="flex h-16 items-center px-4 border-b">
            <Shield className="h-8 w-8 text-blue-600 mr-2" />
            <span className="text-lg font-semibold">InsureClaim</span>
          </div>
          <nav className="flex-1 px-4 py-4 space-y-2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  pathname === item.href ? "bg-blue-100 text-blue-700" : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`}
              >
                <item.icon className="h-5 w-5 mr-3" />
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Top navigation */}
        <div className="sticky top-0 z-40 bg-white shadow-sm border-b">
          <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
            <Button variant="ghost" size="sm" className="lg:hidden" onClick={() => setSidebarOpen(true)}>
              <Menu className="h-5 w-5" />
            </Button>

                        <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm">
                <Bell className="h-5 w-5" />
              </Button>
              {chainId && (
                <div className="flex items-center space-x-1 px-2 py-1 bg-gray-100 rounded-full">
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
              {/* Debug info - remove this in production */}
              {process.env.NODE_ENV === 'development' && address && (
                <div className="text-xs text-gray-500 bg-yellow-100 px-2 py-1 rounded">
                  Debug: {address.slice(0, 6)}...{address.slice(-4)} | Chain: {chainId}
                </div>
              )}
              <div className="flex items-center space-x-2">
                <User className="h-5 w-5 text-gray-400" />
                <span className="text-sm font-medium text-gray-700">
                  {address ? (
                    ensLoading ? (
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
                        {chainId === 8453 && !ensName && (
                          <span className="ml-2 text-xs text-orange-600">(No BaseName found)</span>
                        )}
                      </span>
                    )
                  ) : (
                    "Not connected"
                  )}
                </span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={disconnectWallet}
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="flex-1">{children}</main>
      </div>
    </div>
  )
}
