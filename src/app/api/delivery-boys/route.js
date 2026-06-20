import { dbConnect } from '@/lib/dbConnect';
import DeliveryBoyModel from '@/models/DeliveryBoy.Model'; 
import { NextResponse } from 'next/server';

// GET - Sab delivery boys
export async function GET() {
  try {
    await dbConnect();
    const boys = await DeliveryBoyModel.find({ isActive: true });
    return NextResponse.json({ success: true, data: boys });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// POST - Naya delivery boy
export async function POST(request) {
  try {
    await dbConnect();
    const body = await request.json();
    
    const existing = await DeliveryBoyModel.findOne({ $or: [{ code: body.code }, { phone: body.phone }] });
    if (existing) {
      return NextResponse.json({ success: false, error: 'Code or Phone already exists' }, { status: 400 });
    }
    
    const boy = await DeliveryBoyModel.create(body);
    return NextResponse.json({ success: true, data: boy }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}