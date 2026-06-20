import { dbConnect } from '@/lib/dbConnect';
import DeliveryBoyModel from '@/models/DeliveryBoy.Model';
import { NextResponse } from 'next/server';

export  async function GET( request,{params}) {
    try {
        await dbConnect();

         const { id } = await params;
    const boy = await DeliveryBoyModel.findById(id).select('-password');
    if (!boy) {
      return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: boy });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
        
// PUT - Update delivery boy
export async function PUT(request, { params }) {
  try {
    await dbConnect();
    const { id } = await params;
    const body = await request.json();
    
    const boy = await DeliveryBoyModel.findByIdAndUpdate(id, body, { new: true });
    if (!boy) {
      return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: boy });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// DELETE - Remove delivery boy
export async function DELETE(request, { params }) {
  try {
    await dbConnect();
    const { id } = await params;
    const boy = await DeliveryBoyModel.findByIdAndDelete(id);
    if (!boy) {
      return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, message: 'Deleted successfully' });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}