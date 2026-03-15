const express = require("express");

const {
  getBalance,
  transferMoney,
  getStatement
} = require("../controllers/accountController");

const authMiddleware = require("../middlewares/authMiddleware");

const router = express.Router();


// GET USER BALANCE
router.get("/balance", authMiddleware, getBalance);


// SEND MONEY
router.post("/transfer", authMiddleware, transferMoney);


// ACCOUNT STATEMENT
router.get("/statement", authMiddleware, getStatement);


module.exports = router;