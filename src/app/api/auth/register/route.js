import { dbConnect } from '@/lib/dbConnect';
import UserModel from '@/models/User.Model';
import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';

export async function POST(request) {
  try {
    await dbConnect();
    const body = await request.json();
    
    // Check if admin already exists
    const existing = await UserModel.findOne({ email: body.email });
    if (existing) {
      return NextResponse.json({ 
        success: false, 
        error: 'Admin already exists' 
      }, { status: 400 });
    }
    
    const hashedPassword = await bcrypt.hash(body.password, 10);

    // Create admin (password plain text for now)
    const admin = await UserModel.create({
      name: body.name,
      email: body.email,
      password: hashedPassword,
      role: body.role || 'admin', 
    });
    
    return NextResponse.json({ 
      success: true, 
      data: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role
      }
    }, { status: 201 });
  } catch (error) {
    console.error('Register Error:', error);
    return NextResponse.json({ 
      success: false, 
      error: error.message 
    }, { status: 500 });
  }
}