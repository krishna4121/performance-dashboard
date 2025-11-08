import { NextRequest, NextResponse } from 'next/server';
import { generateTimeSeriesData } from '@/lib/dataGenerator';

/**
 * API endpoint for generating time-series data
 */
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const count = parseInt(searchParams.get('count') || '10000');
  const startTime = parseInt(searchParams.get('startTime') || String(Date.now() - 3600000));
  const endTime = parseInt(searchParams.get('endTime') || String(Date.now()));

  try {
    const data = generateTimeSeriesData(count, startTime, endTime);
    
    return NextResponse.json({
      success: true,
      data,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to generate data',
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { count = 10000, startTime, endTime } = body;

    const data = generateTimeSeriesData(
      count,
      startTime || Date.now() - 3600000,
      endTime || Date.now()
    );

    return NextResponse.json({
      success: true,
      data,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to generate data',
      },
      { status: 500 }
    );
  }
}
