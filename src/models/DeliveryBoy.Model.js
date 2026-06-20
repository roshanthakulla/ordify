import mongoose from 'mongoose';

const DeliveryBoySchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true, unique: true },
  code: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  isActive: { type: Boolean, default: true },
  totalDeliveries: { type: Number, default: 0 }
}, { timestamps: true });

const DeliveryBoy = mongoose.models.DeliveryBoy || mongoose.model('DeliveryBoy', DeliveryBoySchema);
export default DeliveryBoy; 