import { NextResponse } from 'next/server';
import { MOCK_SPONSORS, MOCK_VIDEOS, MOCK_MATCHES } from '@/lib/mock-db';

export const dynamic = 'force-dynamic';

export async function GET() {
  const totalSponsors = MOCK_SPONSORS.length;

  const activeVideos = MOCK_VIDEOS.filter(v => v.status !== 'Published').length;

  const filledMatches = MOCK_MATCHES.filter(m => m.status === 'Confirmed').length;

  const totalRevenue = MOCK_MATCHES
    .filter(m => m.status === 'Confirmed')
    .reduce((sum, m) => sum + (m.agreedPrice || 0), 0);

  // Get recent activity
  const recentMatches = MOCK_MATCHES
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .slice(0, 5)
    .map(m => {
        const sponsor = MOCK_SPONSORS.find(s => s.id === m.sponsorId);
        const video = MOCK_VIDEOS.find(v => v.id === m.videoId);
        return { ...m, sponsor, video };
    });

  return NextResponse.json({
    totalSponsors,
    activeVideos,
    filledSlots: filledMatches,
    totalRevenue,
    recentMatches
  });
}
