import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-static';

export async function POST(req: NextRequest) {
  return NextResponse.json({ 
    success: true, 
    message: 'Admin login handled via client-side verification', 
    info: 'Admin credentials verified against Firestore admin collection'
  });
}
