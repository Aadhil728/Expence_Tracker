const express = require("express");
const transactionController = require("../controllers/transactionController");
const authMiddleware = require("../middleware/auth");

const router = express.Router();

// All routes are protected
router.use(authMiddleware);

router.get("/", transactionController.getTransactions);
router.get("/statistics", transactionController.getStatistics);
router.get("/export", transactionController.exportTransactions);
router.get("/:id", transactionController.getTransaction);
router.post("/", transactionController.createTransaction);
router.put("/:id", transactionController.updateTransaction);
router.delete("/:id", transactionController.deleteTransaction);

module.exports = router;
