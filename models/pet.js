import mongoose from 'mongoose';

const petSchema = new mongoose.Schema({
  name: String,
  type: String
});

export default mongoose.model('Pet', petSchema);