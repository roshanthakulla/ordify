import { dbConnect } from '@/lib/dbConnect'; 
import OrderModel from '@/models/Order.Model';
import { NextResponse } from 'next/server';

// GET - Sab orders
// export async function GET() {
//   try {
//     await dbConnect();
//     const orders = await OrderModel.find()
//       .populate('deliveryBoyId', 'name phone')
//       .sort({ orderDate: -1 });
//     return NextResponse.json({ success: true, data: orders });
//   } catch (error) {
//     console.error('GET Error:', error);
//     return NextResponse.json({ 
//       success: false, 
//       error: error.message 
//     }, { status: 500 });
//   }
// }
// GET - Sab orders ya specific delivery boy ke orders
// export async function GET(request) {
//   try {
//     await dbConnect()
    
//     const { searchParams } = new URL(request.url)
//     const deliveryBoyId = searchParams.get('deliveryBoyId')
    
//     let query = {}
//     if (deliveryBoyId) {
//       query.deliveryBoyId = deliveryBoyId
//     }
    
//     const orders = await OrderModel.find(query)
//       .populate('deliveryBoyId', 'name phone')
//       .sort({ orderDate: -1 })
    
//     return NextResponse.json({ success: true, data: orders })
//   } catch (error) {
//     console.error('GET Error:', error)
//     return NextResponse.json(
//       { success: false, error: error.message },
//       { status: 500 }
//     )
//   }
// }

// // POST - Naya order (Manual orderId dena hoga)
// export async function POST(request) {
//   try {
//     await dbConnect();
//     const body = await request.json();
    
//     const order = await OrderModel.create({
//       customerName: body.customerName,
//       customerPhone: body.customerPhone,
//       customerAddress: body.customerAddress,
//       amount: body.amount,
//       dealer: body.dealer,
//       orderedBy: body.orderedBy,
//       deliveryBoyId: body.deliveryBoyId || null,
//       status: 'pending'
//     });
    
//     return NextResponse.json({ success: true, data: order }, { status: 201 });
//   } catch (error) {
//     console.error('POST Error:', error);
//     return NextResponse.json({ 
//       success: false, 
//       error: error.message 
//     }, { status: 500 });
//   }
// }



// GET - Sab orders ya specific delivery boy ke orders
export async function GET(request) {
  try {
    await dbConnect();
    
    const { searchParams } = new URL(request.url);
    const deliveryBoyId = searchParams.get('deliveryBoyId');
    
    let query = {};
    if (deliveryBoyId) {
      query.deliveryBoyId = deliveryBoyId;
    }
    
    const orders = await OrderModel.find(query)
      .populate('deliveryBoyId', 'name phone')
      .sort({ orderDate: -1 });
    
    return NextResponse.json({ success: true, data: orders });
  } catch (error) {
    console.error('GET Error:', error);
    return NextResponse.json({ 
      success: false, 
      error: error.message 
    }, { status: 500 });
  }
}

// POST - Naya order
export async function POST(request) {
  try {
    await dbConnect();
    const body = await request.json();
    
    // Generate orderId
    const lastOrder = await OrderModel.findOne().sort({ orderDate: -1 });
    let lastNum = 0;
    if (lastOrder && lastOrder.orderId) {
      const match = lastOrder.orderId.match(/ORDER-(\d+)/);
      if (match) lastNum = parseInt(match[1]);
    }
    const orderId = `ORDER-${lastNum + 1}`;
    
    const order = await OrderModel.create({
      orderId,
      customerName: body.customerName,
      customerPhone: body.customerPhone,
      customerAddress: body.customerAddress,
      amount: body.amount,
      dealer: body.dealer,
      orderedBy: body.orderedBy || "Admin",
      deliveryBoyId: body.deliveryBoyId || null,
      items: body.items || [],
      status: "pending",
      notes: body.notes || "",
    });
    
    return NextResponse.json({ success: true, data: order }, { status: 201 });
  } catch (error) {
    console.error('POST Error:', error);
    return NextResponse.json({ 
      success: false, 
      error: error.message 
    }, { status: 500 });
  }
}