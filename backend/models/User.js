import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    // 🔑 for Google users
    firebaseUid: { type: String },

    // 🔑 for custom auth users
    password: { type: String },

    provider: {
      type: String,
      enum: ["google", "local"],
      default: "local",
    },

    name: String,
    email: { type: String, unique: true },
    photoURL: String,

    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },

    cartItems: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },

    orders: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
