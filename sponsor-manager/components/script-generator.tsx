"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { Copy, RefreshCw, FileText } from "lucide-react"

export function ScriptGenerator({ sponsor, video }: { sponsor: any, video: any }) {
  const [script, setScript] = useState("")
  const [generated, setGenerated] = useState(false)

  const generateScript = () => {
    const intros = [
      "I'm super excited to partner with",
      "This video is brought to you by",
      "Huge thanks to"
    ]
    const intro = intros[Math.floor(Math.random() * intros.length)]

    const talkingPoints: any = {
      "Tech": "building the future of software. It's the tool I use every day to manage my workflow.",
      "Productivity": "helping you get more done in less time. If you feel overwhelmed, this is the solution.",
      "Food": "delivering fresh, healthy meals right to your door. No more grocery shopping stress.",
      "Finance": "making investing simple and accessible. Take control of your financial future today."
    }

    const point = talkingPoints[sponsor.industry] || "supporting creators like me."

    const cta = `Check out ${sponsor.name} at the link in the description!`

    const newScript = `[HOOK]\n${intro} ${sponsor.name}!\n\n[BODY]\n${sponsor.name} is ${point}\n\n[CTA]\n${cta}`
    setScript(newScript)
    setGenerated(true)
  }

  return (
    <Card className="mt-4 border-dashed">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium flex items-center">
            <FileText className="mr-2 h-4 w-4" />
            AI Script Assistant
        </CardTitle>
      </CardHeader>
      <CardContent>
        {!generated ? (
            <div className="text-center py-4">
                <p className="text-xs text-muted-foreground mb-4">Generate a 30s ad read for this spot.</p>
                <Button onClick={generateScript} size="sm" variant="secondary">Generate Script</Button>
            </div>
        ) : (
            <div className="bg-muted p-3 rounded-md text-sm whitespace-pre-wrap font-mono">
                {script}
            </div>
        )}
      </CardContent>
      {generated && (
        <CardFooter className="flex justify-between pt-0">
             <Button variant="ghost" size="sm" onClick={generateScript}><RefreshCw className="h-3 w-3 mr-1" /> Regenerate</Button>
             <Button variant="ghost" size="sm" onClick={() => navigator.clipboard.writeText(script)}><Copy className="h-3 w-3 mr-1" /> Copy</Button>
        </CardFooter>
      )}
    </Card>
  )
}
