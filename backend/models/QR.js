const mongoose = require("mongoose");

const qrSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  type: String,
  originalData: String,
  shortId: String,
  qrImage: String,
  scans: {
    type: Number,
    default: 0
  }
}, { timestamps: true });

module.exports = mongoose.model("QR", qrSchema);