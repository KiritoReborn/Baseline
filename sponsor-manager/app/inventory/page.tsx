"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Video, Plus, Calendar, CheckCircle2 } from "lucide-react"
import { ScriptGenerator } from "@/components/script-generator"
import { InvoiceModal } from "@/components/invoice-modal"

export default function InventoryPage() {
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState({
    title: "",
    category: "Tech",
    contentType: "Reel",
    status: "Idea",
    totalSlots: 1
  })

  // State to toggle expanded view for a video
  const [expandedVideo, setExpandedVideo] = useState<string | null>(null)

  useEffect(() => {
    fetchVideos()
  }, [])

  const fetchVideos = async () => {
    const res = await fetch("/api/videos")
    const data = await res.json()
    setVideos(data)
    setLoading(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await fetch("/api/videos", {
      method: "POST",
      body: JSON.stringify(formData),
      headers: { "Content-Type": "application/json" }
    })
    fetchVideos()
    setFormData({ ...formData, title: "" })
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold tracking-tight">Content Inventory</h2>
        <Button variant="outline">
          <Calendar className="mr-2 h-4 w-4" /> View Calendar
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-5">
          <CardHeader>
            <CardTitle>Upcoming Content</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {loading ? <p>Loading...</p> : videos.map((v: any) => {
                 const confirmedMatches = v.matches?.filter((m: any) => m.status === 'Confirmed') || []
                 const isFilled = confirmedMatches.length >= v.totalSlots

                 return (
                <div key={v.id} className="border rounded-lg bg-card transition-all">
                  <div className="flex items-center justify-between p-4">
                    <div className="flex items-center space-x-4 cursor-pointer" onClick={() => setExpandedVideo(expandedVideo === v.id ? null : v.id)}>
                        <div className="p-2 bg-secondary rounded-full">
                        <Video className="h-4 w-4" />
                        </div>
                        <div>
                        <p className="text-sm font-medium leading-none">{v.title}</p>
                        <p className="text-xs text-muted-foreground mt-1">{v.category} • {v.contentType}</p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-4">
                        <div className="text-xs font-semibold px-2 py-1 bg-blue-100 text-blue-700 rounded-full">
                            {v.status}
                        </div>
                        <div className="text-sm text-muted-foreground">
                            {confirmedMatches.length}/{v.totalSlots} Filled
                        </div>
                        {confirmedMatches.length > 0 && (
                            <Button size="sm" variant="outline" className="border-green-500 text-green-600 hover:bg-green-50" onClick={() => setExpandedVideo(expandedVideo === v.id ? null : v.id)}>
                                <CheckCircle2 className="h-4 w-4 mr-1" /> Manage
                            </Button>
                        )}
                        {!isFilled && (
                            <Button size="sm" variant="secondary" onClick={() => window.location.href = `/match/${v.id}`}>
                                Find Sponsor
                            </Button>
                        )}
                    </div>
                  </div>

                  {/* Expanded Details for Confirmed Sponsors */}
                  {expandedVideo === v.id && confirmedMatches.length > 0 && (
                      <div className="border-t bg-muted/30 p-4 space-y-4">
                          <h4 className="text-sm font-semibold text-muted-foreground mb-2">Active Campaigns</h4>
                          {confirmedMatches.map((match: any) => (
                              <div key={match.id} className="bg-background border rounded p-4">
                                  <div className="flex justify-between items-center mb-4">
                                      <div>
                                          <span className="font-bold">{match.sponsor?.name || "Sponsor"}</span>
                                          <span className="text-xs text-muted-foreground ml-2">(${match.agreedPrice?.toLocaleString()})</span>
                                      </div>
                                      <div className="flex space-x-2">
                                          <InvoiceModal match={match} sponsor={match.sponsor || { name: 'Unknown', industry: 'Tech' }} video={v} />
                                      </div>
                                  </div>

                                  <ScriptGenerator sponsor={match.sponsor || { name: 'Brand', industry: 'Tech' }} video={v} />
                              </div>
                          ))}
                      </div>
                  )}
                </div>
              )})}
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-2">
          <CardHeader>
            <CardTitle>New Video Idea</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Video Title</label>
                <Input
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                  placeholder="e.g. My Desk Setup 2024"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Category</label>
                <select
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={formData.category}
                  onChange={e => setFormData({...formData, category: e.target.value})}
                >
                  <option>Tech</option>
                  <option>Lifestyle</option>
                  <option>Finance</option>
                  <option>Vlog</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Type</label>
                <select
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={formData.contentType}
                  onChange={e => setFormData({...formData, contentType: e.target.value})}
                >
                  <option>Reel</option>
                  <option>Long-form</option>
                  <option>Short</option>
                </select>
              </div>
              <Button type="submit" className="w-full">Add to Inventory</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
