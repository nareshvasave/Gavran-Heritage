import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-static';

export async function GET(req: NextRequest) {
  return NextResponse.json({ success: true, profile: null, info: 'Profile fetched via Firestore client SDK' });
}

export async function PUT(req: NextRequest) {
  return NextResponse.json({ success: true, message: 'Profile updated via Firestore client SDK' });
}
