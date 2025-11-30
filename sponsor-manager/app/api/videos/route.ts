import { NextResponse } from 'next/server';
import { MOCK_VIDEOS } from '@/lib/mock-db';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newVideo = {
        id: Math.random().toString(36).substr(2, 9),
        title: body.title,
        contentType: body.contentType,
        category: body.category,
        status: body.status,
        totalSlots: parseInt(body.totalSlots || '1'),
        matches: [],
        createdAt: new Date(),
    };
    MOCK_VIDEOS.push(newVideo);
    return NextResponse.json(newVideo);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create video' }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json(MOCK_VIDEOS);
}
