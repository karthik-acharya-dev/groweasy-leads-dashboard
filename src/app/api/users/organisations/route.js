import { NextResponse } from 'next/server';
import { organisations } from '../../mockData';

export async function GET() {
  return NextResponse.json({
    data: organisations
  });
}
