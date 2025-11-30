import { NextResponse } from 'next/server';
import { MOCK_SPONSORS, MOCK_VIDEOS, MOCK_MATCHES } from '@/lib/mock-db';
import { differenceInDays } from 'date-fns';

export const dynamic = 'force-dynamic';

// The "Local Intelligence Engine"
function calculateMatchScore(sponsor: any, video: any) {
  let score = 0;
  const reasons: string[] = [];

  // 1. Category Match (40 pts)
  if (sponsor.industry === video.category) {
    score += 40;
    reasons.push(`Perfect Industry Match (${sponsor.industry})`);
  } else if (['Tech', 'Productivity', 'Finance'].includes(sponsor.industry) && video.category === 'Tech') {
     score += 20;
     reasons.push(`Related Industry (${sponsor.industry} fits ${video.category})`);
  }

  // 2. Preferred Content Type (20 pts)
  if (sponsor.preferredTypes.includes(video.contentType)) {
    score += 20;
    reasons.push(`Prefers ${video.contentType}s`);
  }

  // 3. Tier/Budget Fit (20 pts)
  if (video.contentType === 'Long-form' && sponsor.tier === 'Tier 1') {
    score += 20;
    reasons.push("Big Budget fit for Long-form");
  } else if (video.contentType === 'Reel' && ['Tier 2', 'Tier 3'].includes(sponsor.tier)) {
    score += 20;
    reasons.push("Good Budget fit for Short-form");
  }

  // 4. Cooldown / Novelty (20 pts)
  if (!sponsor.lastBookedAt) {
    score += 20;
    reasons.push("New Sponsor Opportunity");
  } else {
    const daysSinceLast = differenceInDays(new Date(), new Date(sponsor.lastBookedAt));
    if (daysSinceLast > 60) {
      score += 20;
      reasons.push(`Fresh: Not used in ${daysSinceLast} days`);
    } else if (daysSinceLast < 14) {
      score -= 30;
      reasons.push(`Warning: Used recently (${daysSinceLast} days ago)`);
    }
  }

  // 5. Rating Boost
  if (sponsor.rating > 4.5) {
     score += 10;
     reasons.push("Top Rated Partner");
  }

  return {
    score: Math.min(Math.max(score, 0), 100), // Clamp 0-100
    reason: reasons.join(", ")
  };
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ videoId: string }> }
) {
  try {
    const { videoId } = await params;

    const video = MOCK_VIDEOS.find(v => v.id === videoId);

    if (!video) {
      return NextResponse.json({ error: 'Video not found' }, { status: 404 });
    }

    // Get all sponsors
    const sponsors = MOCK_SPONSORS;

    // Calculate scores for each sponsor
    const recommendations = sponsors.map(sponsor => {
      // Check if already matched/booked (Mock check)
      const isBooked = video.matches.some((m: any) => m.sponsorId === sponsor.id);
      if (isBooked) return null;

      const { score, reason } = calculateMatchScore(sponsor, video);

      return {
        ...sponsor,
        matchScore: score,
        matchReason: reason
      };
    })
    .filter(Boolean)
    .sort((a, b) => (b?.matchScore || 0) - (a?.matchScore || 0));

    return NextResponse.json(recommendations);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to generate matches' }, { status: 500 });
  }
}

export async function POST(
    request: Request,
    { params }: { params: Promise<{ videoId: string }> }
  ) {
    try {
      const { videoId } = await params;
      const body = await request.json();

      const match = {
            id: Math.random().toString(36).substr(2, 9),
            videoId: videoId,
            sponsorId: body.sponsorId,
            status: body.status || "Suggested",
            matchScore: body.matchScore,
            matchReason: body.matchReason,
            createdAt: new Date(),
            agreedPrice: 1500 // Mock price
      };

      MOCK_MATCHES.push(match);

      // Update video matches
      const video = MOCK_VIDEOS.find(v => v.id === videoId);
      if(video) video.matches.push(match as any);

      return NextResponse.json(match);
    } catch (error) {
      return NextResponse.json({ error: 'Failed to save match' }, { status: 500 });
    }
  }
