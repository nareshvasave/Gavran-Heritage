import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-static';

export async function POST(req: NextRequest) {
  return NextResponse.json({ verified: false, info: 'Payment verification handled client-side or via webhook' });
}
