"use client"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { FileText, Download } from "lucide-react"

export function InvoiceModal({ match, sponsor, video }: { match: any, sponsor: any, video: any }) {
  const invoiceId = `INV-${match.id.substring(0, 6).toUpperCase()}`
  const date = new Date().toLocaleDateString()
  const amount = match.agreedPrice || 1500

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
            <FileText className="mr-2 h-4 w-4" /> View Invoice
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl bg-white text-black">
        <DialogHeader>
          <DialogTitle>Invoice #{invoiceId}</DialogTitle>
        </DialogHeader>
        <div className="p-6 border rounded-sm shadow-sm">
            <div className="flex justify-between mb-8">
                <div>
                    <h1 className="text-xl font-bold">CREATOR OS</h1>
                    <p className="text-sm text-gray-500">123 Creator Way<br/>Los Angeles, CA</p>
                </div>
                <div className="text-right">
                    <h2 className="text-lg font-bold text-gray-700">INVOICE</h2>
                    <p className="text-sm text-gray-500">Date: {date}</p>
                </div>
            </div>

            <div className="mb-8">
                <h3 className="text-xs font-bold uppercase text-gray-400 mb-2">Bill To</h3>
                <p className="font-semibold">{sponsor.name}</p>
                <p className="text-sm text-gray-600">{sponsor.industry} Division</p>
                <p className="text-sm text-gray-600">{sponsor.contactEmail || "billing@brand.com"}</p>
            </div>

            <table className="w-full mb-8">
                <thead>
                    <tr className="border-b-2 border-gray-200">
                        <th className="text-left py-2 text-sm">Description</th>
                        <th className="text-right py-2 text-sm">Amount</th>
                    </tr>
                </thead>
                <tbody>
                    <tr className="border-b border-gray-100">
                        <td className="py-4">
                            <p className="font-medium">Sponsorship: {video.title}</p>
                            <p className="text-xs text-gray-500">{video.contentType} • {video.category}</p>
                        </td>
                        <td className="text-right py-4 font-mono">
                            ${amount.toLocaleString()}
                        </td>
                    </tr>
                </tbody>
            </table>

            <div className="flex justify-end">
                <div className="text-right">
                    <p className="text-sm text-gray-500">Subtotal</p>
                    <p className="text-2xl font-bold">${amount.toLocaleString()}</p>
                </div>
            </div>
        </div>
        <div className="flex justify-end space-x-2">
            <Button onClick={() => window.print()}>
                <Download className="mr-2 h-4 w-4" /> Print / PDF
            </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
