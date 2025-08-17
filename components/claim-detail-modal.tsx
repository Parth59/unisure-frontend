"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { FileText, Download, MessageSquare, Calendar, DollarSign, MapPin } from "lucide-react"

interface ClaimDetailModalProps {
  isOpen: boolean
  onClose: () => void
  claimId: string
}

export function ClaimDetailModal({ isOpen, onClose, claimId }: ClaimDetailModalProps) {
  // Mock claim data - in real app, this would be fetched based on claimId
  const claim = {
    id: "CLM-2024-001",
    type: "Auto Insurance",
    amount: "$3,200",
    status: "Under Review",
    description: "Vehicle collision damage repair following rear-end collision on Highway 101",
    incidentDate: "2024-01-10",
    submittedDate: "2024-01-15",
    location: "Highway 101, San Francisco, CA",
    adjuster: "Sarah Johnson",
    estimatedResolution: "2024-02-15",
    documents: [
      { name: "Police Report.pdf", size: "2.3 MB" },
      { name: "Damage Photos.zip", size: "15.7 MB" },
      { name: "Repair Estimate.pdf", size: "1.1 MB" },
    ],
    timeline: [
      { date: "2024-01-15", event: "Claim submitted", status: "completed" },
      { date: "2024-01-16", event: "Initial review completed", status: "completed" },
      { date: "2024-01-18", event: "Adjuster assigned", status: "completed" },
      { date: "2024-01-20", event: "Vehicle inspection scheduled", status: "current" },
      { date: "2024-02-15", event: "Estimated resolution", status: "pending" },
    ],
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Under Review":
        return "bg-yellow-100 text-yellow-800"
      case "Approved":
        return "bg-green-100 text-green-800"
      case "Processing":
        return "bg-blue-100 text-blue-800"
      case "Paid":
        return "bg-green-100 text-green-800"
      case "Rejected":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="text-xl">{claim.id}</DialogTitle>
              <DialogDescription>{claim.type}</DialogDescription>
            </div>
            <Badge className={getStatusColor(claim.status)}>{claim.status}</Badge>
          </div>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h3 className="font-semibold mb-2">Claim Details</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4 text-gray-500" />
                  <span className="font-medium">Amount:</span>
                  <span>{claim.amount}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-gray-500" />
                  <span className="font-medium">Incident Date:</span>
                  <span>{claim.incidentDate}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-gray-500" />
                  <span className="font-medium">Location:</span>
                  <span>{claim.location}</span>
                </div>
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="font-semibold mb-2">Description</h3>
              <p className="text-sm text-gray-600">{claim.description}</p>
            </div>

            <Separator />

            <div>
              <h3 className="font-semibold mb-3">Supporting Documents</h3>
              <div className="space-y-2">
                {claim.documents.map((doc, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-gray-500" />
                      <span className="text-sm font-medium">{doc.name}</span>
                      <span className="text-xs text-gray-500">({doc.size})</span>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="font-semibold mb-3">Claim Timeline</h3>
              <div className="space-y-3">
                {claim.timeline.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div
                      className={`w-3 h-3 rounded-full mt-1 ${
                        item.status === "completed"
                          ? "bg-green-500"
                          : item.status === "current"
                            ? "bg-blue-500"
                            : "bg-gray-300"
                      }`}
                    />
                    <div>
                      <p className="text-sm font-medium">{item.event}</p>
                      <p className="text-xs text-gray-500">{item.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="font-semibold mb-2">Assigned Adjuster</h3>
              <p className="text-sm">{claim.adjuster}</p>
              <Button variant="outline" size="sm" className="mt-2 bg-transparent">
                <MessageSquare className="h-4 w-4 mr-2" />
                Contact Adjuster
              </Button>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Estimated Resolution</h3>
              <p className="text-sm text-gray-600">{claim.estimatedResolution}</p>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-4 border-t">
          <Button variant="outline" onClick={onClose} className="bg-transparent">
            Close
          </Button>
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Download Summary
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
