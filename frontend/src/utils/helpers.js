// Format currency
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
};

// Format date
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

// Validate form data
export const validateTransaction = (data) => {
  const errors = {};

  if (!data.title || data.title.trim() === "") {
    errors.title = "Title is required";
  }

  if (!data.amount || data.amount <= 0) {
    errors.amount = "Amount must be greater than 0";
  }

  if (!data.type || !["Income", "Expense"].includes(data.type)) {
    errors.type = "Type is required";
  }

  if (!data.category) {
    errors.category = "Category is required";
  }

  return errors;
};

// Get category color
export const getCategoryColor = (category) => {
  const colors = {
    Food: "bg-orange-100 text-orange-800",
    Transport: "bg-blue-100 text-blue-800",
    Bills: "bg-red-100 text-red-800",
    Salary: "bg-green-100 text-green-800",
    Shopping: "bg-purple-100 text-purple-800",
    Other: "bg-gray-100 text-gray-800",
  };
  return colors[category] || "bg-gray-100 text-gray-800";
};

// Get transaction type color
export const getTypeColor = (type) => {
  return type === "Income" ? "text-green-600" : "text-red-600";
};
