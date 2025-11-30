// Mock Data Store for Demo purposes (to bypass build-time DB connection issues)

export const MOCK_SPONSORS = [
    {
        id: '1',
        name: 'Vercel',
        industry: 'Tech',
        tier: 'Tier 1',
        minViews: 10000,
        preferredTypes: 'Reel,Long-form',
        lastBookedAt: '2023-10-01',
        rating: 5.0,
        createdAt: new Date(),
    },
    {
        id: '2',
        name: 'Notion',
        industry: 'Productivity',
        tier: 'Tier 1',
        minViews: 5000,
        preferredTypes: 'Long-form',
        lastBookedAt: null, // Never booked
        rating: 4.8,
        createdAt: new Date(),
    },
    {
        id: '3',
        name: 'HelloFresh',
        industry: 'Food',
        tier: 'Tier 2',
        minViews: 2000,
        preferredTypes: 'Reel,Short',
        lastBookedAt: '2023-11-15',
        rating: 4.2,
        createdAt: new Date(),
    }
];

export const MOCK_MATCHES: any[] = [
    {
        id: 'm1',
        videoId: 'v1',
        sponsorId: '1', // Vercel
        status: 'Confirmed',
        matchScore: 100,
        matchReason: 'Perfect Match',
        createdAt: new Date(),
        agreedPrice: 2500
    }
];

export const MOCK_VIDEOS: {
    id: string;
    title: string;
    contentType: string;
    category: string;
    status: string;
    totalSlots: number;
    matches: any[];
    createdAt: Date;
}[] = [
    {
        id: 'v1',
        title: 'My Desk Setup 2025',
        contentType: 'Long-form',
        category: 'Tech',
        status: 'Scripting',
        totalSlots: 2,
        matches: [MOCK_MATCHES[0]], // Pre-filled with Vercel match
        createdAt: new Date(),
    },
    {
        id: 'v2',
        title: 'Top 5 Productivity Apps',
        contentType: 'Reel',
        category: 'Productivity',
        status: 'Idea',
        totalSlots: 1,
        matches: [],
        createdAt: new Date(),
    }
];
