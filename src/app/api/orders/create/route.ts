import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-static';

export async function POST(req: NextRequest) {
  return NextResponse.json({
    success: true,
    message: 'Order creation handled via Firestore client SDK',
    order: {
      orderNumber: 'GHP-000000',
      info: 'Orders are saved directly to Firestore from the client',
    },
  }, { status: 201 });
}
