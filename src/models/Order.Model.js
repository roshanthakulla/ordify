import mongoose from 'mongoose';
import DeliveryBoy from './DeliveryBoy.Model';

const OrderSchema = new mongoose.Schema({
  orderId: { type: String, unique: true },
  customerName: { type: String, required: true },
  customerPhone: { type: String, required: true },
  customerAddress: { type: String, required: true },
  amount: { type: Number, required: true },
  dealer: { type: String, required: true },
  orderedBy: { type: String, required: true },
  deliveryBoyId: { type: mongoose.Schema.Types.ObjectId, ref: 'DeliveryBoy', default: null },
  deliveredByName: { type: String, default: null },
  status: { 
    type: String, 
    enum: ['pending', 'delivery_allotted', 'completed'], 
    default: 'pending' 
  },
  orderDate: { type: Date, default: Date.now }
}, { timestamps: true });


// ✅ Pre-save middleware (remove 'next' if not needed)
OrderSchema.pre('save', async function() {
  if (!this.orderId) {
    const lastOrder = await this.constructor.findOne().sort({ orderDate: -1 });
    let lastNum = 0;

    if (lastOrder && lastOrder.orderId) {
      const match = lastOrder.orderId.match(/ORDER-(\d+)/);
      if (match) {
        lastNum = parseInt(match[1]);
      }
    }
    this.orderId = `ORDER-${lastNum + 1}`;
  }
});

export default mongoose.models.Order || mongoose.model('Order', OrderSchema);