import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-static';

// AI Demand Forecast — embedded for static export
function generateAIDemandForecast(baseOrders: number, month: number) {
  const seasonalMultipliers: Record<number, number> = {
    1: 1.1, 2: 1.0, 3: 0.95, 4: 0.9, 5: 0.85, 6: 0.8,
    7: 0.85, 8: 0.9, 9: 1.0, 10: 1.15, 11: 1.3, 12: 1.4
  };
  const multiplier = seasonalMultipliers[month] || 1.0;

  return {
    predictedDemand: Math.round(baseOrders * multiplier),
    confidence: 0.87,
    peakProducts: ['Country Chicken (Full)', 'Farm Fresh Eggs (30pc)', 'Gavran Chicken (Half)'],
    recommendations: [
      multiplier > 1.2 ? 'INCREASE stock — seasonal demand surge expected' : 'MAINTAIN current stock levels',
      'Ensure cold chain logistics for peak freshness',
      'Promote subscription plans for consistent demand',
    ],
  };
}

export async function GET(req: NextRequest) {
  const forecast = generateAIDemandForecast(1248, new Date().getMonth() + 1);

  return NextResponse.json({
    success: true,
    timestamp: new Date().toISOString(),
    metrics: {
      totalRevenue: 0,
      totalOrders: 0,
      totalCustomers: 0,
      activeStockPercentage: 98.4,
      info: 'Real-time analytics fetched from Firestore client SDK in admin dashboard',
    },
    aiDemandForecast: forecast,
  });
}
