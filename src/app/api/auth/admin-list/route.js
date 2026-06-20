
import { dbConnect } from '@/lib/dbConnect';
import UserModel from '@/models/User.Model';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    await dbConnect();
    const admins = await UserModel.find().select('-password'); // Password hide karo
    return NextResponse.json({ success: true, data: admins });
  } catch (error) {
    return NextResponse.json({ 
      success: false, 
      error: error.message 
    }, { status: 500 });
  }
}