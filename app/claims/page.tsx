"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { ClaimsTable } from "@/components/claims-table"
import { SubmitClaimForm } from "@/components/submit-claim-form"
import { ClaimDetailModal } from "@/components/claim-detail-modal"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PlusCircle, FileText } from "lucide-react"

export default function ClaimsPage() {
  const [selectedClaimId, setSelectedClaimId] = useState<string | null>(null)

  return (
    <DashboardLayout>
      <div className="px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Claims Management</h1>
          <p className="text-gray-600">Submit new claims and track existing ones.</p>
        </div>

        <Tabs defaultValue="all-claims" className="space-y-6">
          <TabsList>
            <TabsTrigger value="all-claims" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              All Claims
            </TabsTrigger>
            <TabsTrigger value="submit-claim" className="flex items-center gap-2">
              <PlusCircle className="h-4 w-4" />
              Submit New Claim
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all-claims">
            <ClaimsTable />
          </TabsContent>

          <TabsContent value="submit-claim">
            <SubmitClaimForm />
          </TabsContent>
        </Tabs>

        <ClaimDetailModal
          isOpen={selectedClaimId !== null}
          onClose={() => setSelectedClaimId(null)}
          claimId={selectedClaimId || ""}
        />
      </div>
    </DashboardLayout>
  )
}
