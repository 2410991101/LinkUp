
const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      validate: {
        validator: (value) => !value || /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])?)+$/i.test(value),
        message: "Please enter a valid email address."
      }
    },
    company: {
      type: String,
      default: ""
    },
    role: {
      type: String,
      default: ""
    },
    tags: {
      type: [String],
      default: [],
      set: (values) => [...new Set((Array.isArray(values) ? values : String(values || "").split(",")).map((tag) => String(tag).trim()).filter(Boolean))]
    },
    interactions: [{
      note: { type: String, required: true, trim: true },
      type: { type: String, enum: ["Call", "Email", "Meeting", "Message", "Other"], default: "Other" },
      happenedAt: { type: Date, default: Date.now }
    }],
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Contact", contactSchema);

