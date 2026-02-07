import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  name: String,
  email: { 
    type: String, 
    unique: true 
  },
  password: {
    type: String,
    default: () => bcrypt.hashSync('coder123', 10)
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
  pets: {
    type: Array,
    default: []
  }
});

export default mongoose.model('User', userSchema);