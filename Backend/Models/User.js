const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema(
  {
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
    company: {
      type: String,
      required: true,
      trim: true
    },
    gstin: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
      unique: true,
      validate: {
        validator: function(v) {
          // GSTIN validation: 15 characters, specific format
          return /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(v);
        },
        message: 'GSTIN format is invalid (e.g., 22AAAAA0000A1ZV)'
      }
    },
    password: {
      type: String,
      required: true
    },
    role: {
      type: String,
      enum: ["ADMIN", "ACCOUNTANT"],
      default: "ACCOUNTANT"
    }
    
  },
  { timestamps: true }
);

userSchema.pre('save', async function() {
  if(!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  
}); 

module.exports = mongoose.model("User", userSchema);

