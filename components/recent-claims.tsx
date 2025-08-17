"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { FileText, Eye } from "lucide-react"

export function RecentClaims() {
  const claims = [
    {
      id: "CLM-2024-001",
      type: "Auto Insurance",
      amount: "$3,200",
      status: "Under Review",
      statusColor: "bg-yellow-100 text-yellow-800",
      date: "2024-01-15",
      description: "Vehicle collision damage repair",
    },
    {
      id: "CLM-2024-002",
      type: "Health Insurance",
      amount: "$850",
      status: "Approved",
      statusColor: "bg-green-100 text-green-800",
      date: "2024-01-12",
      description: "Emergency room visit",
    },
    {
      id: "CLM-2024-003",
      type: "Property Insurance",
      amount: "$1,500",
      status: "Processing",
      statusColor: "bg-blue-100 text-blue-800",
      date: "2024-01-10",
      description: "Water damage repair",
    },
    {
      id: "CLM-2023-045",
      type: "Auto Insurance",
      amount: "$2,100",
      status: "Paid",
      statusColor: "bg-green-100 text-green-800",
      date: "2023-12-28",
      description: "Windshield replacement",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Recent Claims</CardTitle>
            <CardDescription>Your latest insurance claim submissions</CardDescription>
          </div>
          <Button variant="outline" size="sm">
            View All
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {claims.map((claim) => (
            <div
              key={claim.id}
              className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center space-x-4">
                <div className="p-2 bg-blue-100 rounded-full">
                  <FileText className="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <p className="font-medium text-sm">{claim.id}</p>
                    <Badge variant="secondary" className={claim.statusColor}>
                      {claim.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600">{claim.description}</p>
                  <p className="text-xs text-gray-500">
                    {claim.type} • {claim.date}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className="font-semibold text-sm">{claim.amount}</span>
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
