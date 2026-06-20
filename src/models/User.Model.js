import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
 email: { type: String, required: true, unique: true },
  password: {
    type: String,
    required: [true, 'Password is required']
  },

   role: { 
    type: String, 
    enum: ['super_admin', 'admin', 'staff'], 
    default: 'admin' 
  },
  isActive: {
    type: Boolean,
    default: true
  },
  lastLogin: {
    type: Date,
    default: null
  }
}, {
  timestamps: true
});

export default mongoose.models.User || mongoose.model('User', UserSchema);