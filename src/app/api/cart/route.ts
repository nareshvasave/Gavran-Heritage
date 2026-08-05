import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-static';

export async function GET(req: NextRequest) {
  return NextResponse.json({ cart: [], info: 'Cart synced via Firestore client SDK' });
}

export async function POST(req: NextRequest) {
  return NextResponse.json({ success: true, message: 'Cart synced via Firestore client SDK' });
}

export async function DELETE(req: NextRequest) {
  return NextResponse.json({ success: true, message: 'Cart cleared via Firestore client SDK' });
}
