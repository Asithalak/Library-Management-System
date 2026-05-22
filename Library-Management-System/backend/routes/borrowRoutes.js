const express = require("express");
const { issueBook, returnBook, getAllBorrows, getMemberBorrows } = require("../controllers/borrowController");

const router = express.Router();

router.post("/issue", issueBook);
router.put("/return/:id", returnBook);
router.get("/all", getAllBorrows);
router.get("/member/:memberId", getMemberBorrows);

module.exports = router;
