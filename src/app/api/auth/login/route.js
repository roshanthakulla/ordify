import { dbConnect } from '@/lib/dbConnect';
import UserModel from '@/models/User.Model';
import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import jwt  from 'jsonwebtoken'; 
export async function POST(request) {
  try {
    await dbConnect();
    const { email, password } = await request.json();
    
    // Find admin by email
    const admin = await UserModel.findOne({ email, isActive: true });
    
    if (!admin) {
      return NextResponse.json({ 
        success: false, 
        error: 'Invalid email or password' 
      }, { status: 401 });
    }


    
    // Check password (plain text for now, you can add bcrypt later)

    const isMatch = await bcrypt.compare(password, admin.password)
  if (!isMatch) {
  return NextResponse.json({ success: false, error: "Invalid email or password" }, { status: 401 });
}


const token = jwt.sign(
  { userId: admin._id, role: admin.role },
  process.env.JWT_SECRET,
  { expiresIn: "7d" }
);
    
    // Update last login
    admin.lastLogin = new Date();
    await admin.save();
    
    return NextResponse.json({ 
      success: true, 
      token,
      data: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role
      }
    });
  } catch (error) {
    return NextResponse.json({ 
      success: false, 
      error: error.message 
    }, { status: 500 });
  }
}