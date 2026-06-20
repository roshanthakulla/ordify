import { NextResponse } from 'next/server';

export async function GET(request) {
  // Get admin from cookies/headers
  const authHeader = request.headers.get('authorization');
  
  if (!authHeader) {
    return NextResponse.json({ success: false, isLoggedIn: false });
  }
  
  // For now, simple check
  return NextResponse.json({ success: true, isLoggedIn: true });
}