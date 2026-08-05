import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-static';

export async function POST(req: NextRequest) {
  return NextResponse.json({
    success: true,
    message: 'Login handled client-side via Firestore',
    info: 'This endpoint is a static placeholder. Real login is handled directly through Firestore client SDK.',
  }, { status: 200 });
}
