"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Plus, Users, Briefcase } from "lucide-react"

export default function SponsorsPage() {
  const [sponsors, setSponsors] = useState([])
  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState({
    name: "",
    industry: "Tech",
    tier: "Tier 2",
    minViews: 0,
    preferredTypes: "Reel"
  })

  useEffect(() => {
    fetchSponsors()
  }, [])

  const fetchSponsors = async () => {
    const res = await fetch("/api/sponsors")
    const data = await res.json()
    setSponsors(data)
    setLoading(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await fetch("/api/sponsors", {
      method: "POST",
      body: JSON.stringify(formData),
      headers: { "Content-Type": "application/json" }
    })
    fetchSponsors()
    setFormData({ ...formData, name: "" }) // Reset name only for speed
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold tracking-tight">Sponsor Vault</h2>
        <Button>
          <Plus className="mr-2 h-4 w-4" /> Import CSV
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Sponsors</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{sponsors.length}</div>
          </CardContent>
        </Card>
        {/* Add more stats cards here later */}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>All Sponsors</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {loading ? <p>Loading...</p> : sponsors.map((s: any) => (
                <div key={s.id} className="flex items-center justify-between border-b pb-4 last:border-0">
                  <div>
                    <p className="text-sm font-medium leading-none">{s.name}</p>
                    <p className="text-sm text-muted-foreground">{s.industry} • {s.tier}</p>
                  </div>
                  <div className="text-sm text-right">
                    <p>{s.preferredTypes}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Add New Sponsor</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Brand Name</label>
                <Input
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  placeholder="e.g. Vercel"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Industry</label>
                  <select
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    value={formData.industry}
                    onChange={e => setFormData({...formData, industry: e.target.value})}
                  >
                    <option>Tech</option>
                    <option>Food</option>
                    <option>Finance</option>
                    <option>Productivity</option>
                    <option>Fashion</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Tier</label>
                  <select
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    value={formData.tier}
                    onChange={e => setFormData({...formData, tier: e.target.value})}
                  >
                    <option>Tier 1</option>
                    <option>Tier 2</option>
                    <option>Tier 3</option>
                  </select>
                </div>
              </div>
              <Button type="submit" className="w-full">Add Sponsor</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
