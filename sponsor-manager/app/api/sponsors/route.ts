import { NextResponse } from 'next/server';
import { MOCK_SPONSORS } from '@/lib/mock-db';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newSponsor = {
        id: Math.random().toString(36).substr(2, 9),
        ...body,
        minViews: parseInt(body.minViews || '0'),
        createdAt: new Date(),
        rating: 5.0,
        totalSpend: 0
    };
    MOCK_SPONSORS.push(newSponsor);
    return NextResponse.json(newSponsor);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create sponsor' }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json(MOCK_SPONSORS);
}
