const mongoose = require("mongoose");

const ItemSchema = new mongoose.Schema(
  {
    title: { type: String },
    description: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Item", ItemSchema);
