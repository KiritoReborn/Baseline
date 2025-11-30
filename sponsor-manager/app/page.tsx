"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card"
import { BarChart3, Users, DollarSign, Clapperboard, ArrowRight, Activity } from "lucide-react"

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalSponsors: 0,
    activeVideos: 0,
    filledSlots: 0,
    totalRevenue: 0,
    recentMatches: []
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/stats')
      .then(res => res.json())
      .then(data => {
        setStats(data)
        setLoading(false)
      })
  }, [])

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
         <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
         <div className="flex space-x-2">
            <Button variant="outline" asChild>
                <Link href="/sponsors">Manage Sponsors</Link>
            </Button>
            <Button asChild>
                <Link href="/inventory">View Inventory</Link>
            </Button>
         </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${stats.totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">+20.1% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Sponsors</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalSponsors}</div>
            <p className="text-xs text-muted-foreground">+2 new this week</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Videos</CardTitle>
            <Clapperboard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activeVideos}</div>
            <p className="text-xs text-muted-foreground">Needs 3 more sponsors</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Fill Rate</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.filledSlots} Deals</div>
            <p className="text-xs text-muted-foreground">Confirmed this month</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Area */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest matched sponsors and deals.</CardDescription>
          </CardHeader>
          <CardContent>
             <div className="space-y-4">
                {loading ? <p>Loading activity...</p> : stats.recentMatches.length === 0 ? <p className="text-muted-foreground">No recent activity.</p> : stats.recentMatches.map((m: any) => (
                    <div key={m.id} className="flex items-center justify-between border-b pb-4 last:border-0">
                        <div className="flex items-center space-x-4">
                             <div className={`w-2 h-2 rounded-full ${m.status === 'Confirmed' ? 'bg-green-500' : 'bg-yellow-500'}`} />
                             <div>
                                <p className="text-sm font-medium">{m.sponsor.name} → {m.video.title}</p>
                                <p className="text-xs text-muted-foreground">{new Date(m.createdAt).toLocaleDateString()}</p>
                             </div>
                        </div>
                        <div className="text-sm font-medium">
                            {m.status}
                        </div>
                    </div>
                ))}
             </div>
          </CardContent>
        </Card>
        <Card className="col-span-3">
            <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Smart tools to save time.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start" asChild>
                    <Link href="/inventory"><PlusIcon className="mr-2 h-4 w-4" /> Create New Video Plan</Link>
                </Button>
                <Button variant="outline" className="w-full justify-start" asChild>
                    <Link href="/sponsors"><Users className="mr-2 h-4 w-4" /> Add Sponsor to Vault</Link>
                </Button>
                <div className="bg-blue-50 p-4 rounded-lg mt-4">
                    <h4 className="font-semibold text-blue-900 text-sm mb-1">AI Insight</h4>
                    <p className="text-xs text-blue-700">You have 2 "Tech" sponsors who haven't been booked in 60+ days. Consider creating a Tech Reel to pitch them.</p>
                </div>
            </CardContent>
        </Card>
      </div>
    </div>
  )
}

function PlusIcon(props: any) {
    return (
        <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 12h14" />
        <path d="M12 5v14" />
      </svg>
    )
}
