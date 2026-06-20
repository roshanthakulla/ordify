import { dbConnect } from '@/lib/dbConnect';
import DeliveryBoyModel from '@/models/DeliveryBoy.Model';
import { NextResponse } from 'next/server';
// POST - Naya delivery boy add karne ke liye

export async function POST(request) {
  try {
    await dbConnect();
    const body = await request.json();
    
    const existingBoy = await DeliveryBoyModel.findOne({ 
      $or: [{ phone: body.phone }, {code: body.code}] 
    });
    
    if (existingBoy) {
      return NextResponse.json(
        { success: false, error: 'Code or Phone already exists' },
        { status: 400 }
      );
    }
    
    const deliveryBoy = await DeliveryBoyModel.create(body);
    
    return NextResponse.json({ success: true, deliveryBoy }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}