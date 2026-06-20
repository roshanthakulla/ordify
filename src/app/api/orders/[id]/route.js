import { dbConnect } from '@/lib/dbConnect'; 
import OrderModel from '@/models/Order.Model'; 
import DeliveryBoy from '@/models/DeliveryBoy.Model'; 
import { NextResponse } from 'next/server';

// GET - Single order by ID
export async function GET(request, { params }) {
  try {
    await dbConnect();
    const { id } = await params;
    
    const order = await OrderModel.findById(id).populate('deliveryBoyId', 'name phone');
    
    if (!order) {
      return NextResponse.json({ 
        success: false, 
        error: 'Order not found' 
      }, { status: 404 });
    }
    
    return NextResponse.json({ success: true, data: order });
  } catch (error) {
    console.error('GET Error:', error);
    return NextResponse.json({ 
      success: false, 
      error: error.message 
    }, { status: 500 });
  }
}

// PUT - Update order
export async function PUT(request, { params }) {
  try {
    await dbConnect();
    const { id } = await  params;
    const body = await request.json();
    
    const updateData = {
      customerName: body.customerName,
      customerPhone: body.customerPhone,
      customerAddress: body.customerAddress,
      amount: body.amount,
      dealer: body.dealer,
      orderedBy: body.orderedBy,
      deliveryBoyId: body.deliveryBoyId || null,
      items: body.items || [],
      notes: body.notes || "",
    };
    
    // Agar status update ho raha hai
    if (body.status) {
      updateData.status = body.status;
      
      // Agar complete ho raha hai toh delivered by set karo
      if (body.status === 'completed' && body.deliveryBoyId) {
        const deliveryBoy = await DeliveryBoy.findById(body.deliveryBoyId);
        if (deliveryBoy) {
          updateData.deliveredByName = deliveryBoy.name;
          updateData.deliveredAt = new Date();
        }
      }
    }
    
    const order = await OrderModel.findByIdAndUpdate(id, updateData, { new: true });
    
    if (!order) {
      return NextResponse.json({ 
        success: false, 
        error: 'Order not found' 
      }, { status: 404 });
    }
    
    return NextResponse.json({ success: true, data: order });
  } catch (error) {
    console.error('PUT Error:', error);
    return NextResponse.json({ 
      success: false, 
      error: error.message 
    }, { status: 500 });
  }
}

// DELETE - Order delete
export async function DELETE(request, { params }) {
  try {
    await dbConnect();
    const { id } = await params;
    
    const order = await OrderModel.findByIdAndDelete(id);
    
    if (!order) {
      return NextResponse.json({ 
        success: false, 
        error: 'Order not found' 
      }, { status: 404 });
    }
    
    return NextResponse.json({ success: true, message: 'Order deleted successfully' });
  } catch (error) {
    console.error('DELETE Error:', error);
    return NextResponse.json({ 
      success: false, 
      error: error.message 
    }, { status: 500 });
  }
}