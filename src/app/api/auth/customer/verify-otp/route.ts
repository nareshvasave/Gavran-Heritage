import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-static';

export async function POST(req: NextRequest) {
  return NextResponse.json({ success: false, message: 'OTP removed. Use standard registration/login.' });
}
