"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card"
import { Check, X, Sparkles, ArrowLeft } from "lucide-react"

// Simple Badge component since I didn't install it yet
function SimpleBadge({ children, className }: { children: React.ReactNode, className?: string }) {
    return <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${className}`}>{children}</span>
}

export default function MatchPage() {
  const params = useParams()
  const router = useRouter()
  const [recommendations, setRecommendations] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (params.videoId) {
        fetchMatches()
    }
  }, [params.videoId])

  const fetchMatches = async () => {
    const res = await fetch(`/api/match/${params.videoId}`)
    const data = await res.json()
    setRecommendations(data)
    setLoading(false)
  }

  const handleAction = async (sponsor: any, status: string) => {
    await fetch(`/api/match/${params.videoId}`, {
        method: 'POST',
        body: JSON.stringify({
            sponsorId: sponsor.id,
            status,
            matchScore: sponsor.matchScore,
            matchReason: sponsor.matchReason
        }),
        headers: { 'Content-Type': 'application/json' }
    })
    // Refresh or go back
    router.push('/inventory')
  }

  return (
    <div className="space-y-8 container mx-auto py-8">
      <div className="flex items-center space-x-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
            <h2 className="text-3xl font-bold tracking-tight">AI Matchmaker</h2>
            <p className="text-muted-foreground">Top recommendations for your video based on historical data.</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {loading ? <p>Analyzing sponsors...</p> : recommendations.map((rec: any, index) => (
            <Card key={rec.id} className={`relative overflow-hidden ${index === 0 ? 'border-primary border-2' : ''}`}>
                {index === 0 && (
                    <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-3 py-1 text-xs font-bold rounded-bl-lg flex items-center">
                        <Sparkles className="h-3 w-3 mr-1" /> Best Match
                    </div>
                )}
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle>{rec.name}</CardTitle>
                            <CardDescription>{rec.industry} • {rec.tier}</CardDescription>
                        </div>
                        <div className="text-right">
                            <span className="text-2xl font-bold text-green-600">{rec.matchScore}%</span>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        <div className="bg-secondary/50 p-3 rounded-md text-sm">
                            <strong>Why?</strong> {rec.matchReason}
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
                            <div>Min Views: {rec.minViews}</div>
                            <div>Rating: {rec.rating} ★</div>
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="flex justify-between gap-2">
                    <Button variant="outline" className="flex-1 text-destructive hover:bg-destructive/10" onClick={() => handleAction(rec, 'Rejected')}>
                        <X className="mr-2 h-4 w-4" /> Dismiss
                    </Button>
                    <Button className="flex-1 bg-green-600 hover:bg-green-700" onClick={() => handleAction(rec, 'Confirmed')}>
                        <Check className="mr-2 h-4 w-4" /> Book
                    </Button>
                </CardFooter>
            </Card>
        ))}

        {recommendations.length === 0 && !loading && (
            <div className="col-span-full text-center py-12">
                <p className="text-muted-foreground">No eligible sponsors found. Try adding more sponsors to your vault.</p>
                <Button variant="link" onClick={() => router.push('/sponsors')}>Go to Vault</Button>
            </div>
        )}
      </div>
    </div>
  )
}
