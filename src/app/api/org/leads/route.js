import { NextResponse } from 'next/server';
import { leads } from '../../mockData';

export async function GET(request) {
  return NextResponse.json({
    data: leads,
    last_cursor_id: "dynamic_lead_45"
  });
}
