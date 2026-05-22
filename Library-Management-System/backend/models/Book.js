const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    author: { type: String, required: true },
    category: String,
    isbn: String,
    quantity: { type: Number, default: 1 },
    availableQuantity: { type: Number, default: 1 },
    description: String,
    coverImage: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Book", bookSchema);
