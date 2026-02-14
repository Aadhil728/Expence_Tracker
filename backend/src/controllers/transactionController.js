const Transaction = require("../models/Transaction");

// Get all transactions for a user
exports.getTransactions = async (req, res, next) => {
  try {
    const { month, category } = req.query;
    const filter = { userId: req.userId };

    // Filter by month if provided
    if (month) {
      const date = new Date(month);
      const nextMonth = new Date(date.getFullYear(), date.getMonth() + 1, 1);
      filter.date = {
        $gte: date,
        $lt: nextMonth,
      };
    }

    // Filter by category if provided
    if (category) {
      filter.category = category;
    }

    const transactions = await Transaction.find(filter).sort({ date: -1 });

    // Calculate totals
    const income = transactions
      .filter((t) => t.type === "Income")
      .reduce((sum, t) => sum + t.amount, 0);

    const expenses = transactions
      .filter((t) => t.type === "Expense")
      .reduce((sum, t) => sum + t.amount, 0);

    const balance = income - expenses;

    res.status(200).json({
      transactions,
      summary: {
        income,
        expenses,
        balance,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Get single transaction
exports.getTransaction = async (req, res, next) => {
  try {
    const transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    // Check if user owns this transaction
    if (transaction.userId.toString() !== req.userId) {
      return res.status(403).json({ message: "Not authorized" });
    }

    res.status(200).json({ transaction });
  } catch (error) {
    next(error);
  }
};

// Create transaction
exports.createTransaction = async (req, res, next) => {
  try {
    const { title, amount, type, category, date, description } = req.body;

    // Validation
    if (!title || !amount || !type || !category) {
      return res
        .status(400)
        .json({ message: "Please provide all required fields" });
    }

    if (!["Income", "Expense"].includes(type)) {
      return res.status(400).json({ message: "Invalid transaction type" });
    }

    if (
      !["Food", "Transport", "Bills", "Salary", "Shopping", "Other"].includes(
        category,
      )
    ) {
      return res.status(400).json({ message: "Invalid category" });
    }

    const transaction = await Transaction.create({
      userId: req.userId,
      title,
      amount,
      type,
      category,
      date: date ? new Date(date) : new Date(),
      description: description || "",
    });

    res.status(201).json({
      message: "Transaction created successfully",
      transaction,
    });
  } catch (error) {
    next(error);
  }
};

// Update transaction
exports.updateTransaction = async (req, res, next) => {
  try {
    let transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    // Check if user owns this transaction
    if (transaction.userId.toString() !== req.userId) {
      return res.status(403).json({ message: "Not authorized" });
    }

    // Update fields
    const { title, amount, type, category, date, description } = req.body;

    if (title) transaction.title = title;
    if (amount) transaction.amount = amount;
    if (type) transaction.type = type;
    if (category) transaction.category = category;
    if (date) transaction.date = new Date(date);
    if (description !== undefined) transaction.description = description;

    transaction = await transaction.save();

    res.status(200).json({
      message: "Transaction updated successfully",
      transaction,
    });
  } catch (error) {
    next(error);
  }
};

// Delete transaction
exports.deleteTransaction = async (req, res, next) => {
  try {
    const transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    // Check if user owns this transaction
    if (transaction.userId.toString() !== req.userId) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await Transaction.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Transaction deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

// Get statistics
exports.getStatistics = async (req, res, next) => {
  try {
    const transactions = await Transaction.find({ userId: req.userId });

    // Calculate by category
    const categoryStats = {};
    transactions.forEach((t) => {
      if (!categoryStats[t.category]) {
        categoryStats[t.category] = { income: 0, expense: 0 };
      }
      if (t.type === "Income") {
        categoryStats[t.category].income += t.amount;
      } else {
        categoryStats[t.category].expense += t.amount;
      }
    });

    // Calculate monthly data
    const monthlyData = {};
    transactions.forEach((t) => {
      const month = t.date.toISOString().substring(0, 7); // YYYY-MM
      if (!monthlyData[month]) {
        monthlyData[month] = { income: 0, expense: 0 };
      }
      if (t.type === "Income") {
        monthlyData[month].income += t.amount;
      } else {
        monthlyData[month].expense += t.amount;
      }
    });

    res.status(200).json({
      categoryStats,
      monthlyData,
    });
  } catch (error) {
    next(error);
  }
};

// Export transactions to CSV
exports.exportTransactions = async (req, res, next) => {
  try {
    const transactions = await Transaction.find({ userId: req.userId }).sort({
      date: -1,
    });

    // Create CSV header
    let csv = "Date,Title,Amount,Type,Category,Description\n";

    // Add transactions
    transactions.forEach((t) => {
      const date = new Date(t.date).toLocaleDateString();
      const description = (t.description || "").replace(/,/g, " ");
      csv += `${date},"${t.title}",${t.amount},"${t.type}","${t.category}","${description}"\n`;
    });

    res.setHeader("Content-Type", "text/csv");
    res.setHeader(
      "Content-Disposition",
      'attachment; filename="transactions.csv"',
    );
    res.send(csv);
  } catch (error) {
    next(error);
  }
};
