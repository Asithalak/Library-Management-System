const mongoose = require("mongoose");

const borrowSchema = new mongoose.Schema(
  {
    memberId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    bookId: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true },
    issueDate: { type: Date, default: Date.now },
    dueDate: Date,
    returnDate: Date,
    status: { type: String, enum: ["borrowed", "returned", "overdue"], default: "borrowed" },
    fineAmount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Borrow", borrowSchema);
