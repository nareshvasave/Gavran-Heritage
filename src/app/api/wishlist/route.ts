import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-static';

export async function GET(req: NextRequest) {
  return NextResponse.json({ wishlist: [], info: 'Wishlist synced via Firestore client SDK' });
}

export async function POST(req: NextRequest) {
  return NextResponse.json({ success: true });
}
