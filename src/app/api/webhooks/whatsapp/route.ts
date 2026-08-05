import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-static';

export async function POST(req: NextRequest) {
  return NextResponse.json({ success: true, message: 'WhatsApp webhook placeholder for static hosting' });
}

export async function GET(req: NextRequest) {
  return NextResponse.json({ status: 'ok' });
}
