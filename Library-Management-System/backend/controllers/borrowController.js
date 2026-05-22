const Borrow = require("../models/Borrow");

exports.issueBook = async (req, res) => {
  try {
    const borrow = await Borrow.create(req.body);
    res.status(201).json(borrow);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.returnBook = async (req, res) => {
  const borrow = await Borrow.findByIdAndUpdate(
    req.params.id,
    { status: "returned", returnDate: new Date() },
    { new: true }
  );
  res.json(borrow);
};

exports.getAllBorrows = async (req, res) => {
  const borrows = await Borrow.find().populate("memberId", "name email").populate("bookId", "title author");
  res.json(borrows);
};

exports.getMemberBorrows = async (req, res) => {
  const borrows = await Borrow.find({ memberId: req.params.memberId }).populate("bookId", "title author");
  res.json(borrows);
};
