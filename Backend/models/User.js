const mongoose = require('mongoose')
const {Schema} = mongoose;
 
const UserSchema = new Schema({
  
   
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    },
    password: {
      type: String,
      required: true,
      minlength: 6
    },
    role: {
      type: String,
      enum: ["USER", "ADMIN"],
      default: "USER"
    },
    isVerified: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true });

  const User = mongoose.model('user', UserSchema);

module.exports = User;