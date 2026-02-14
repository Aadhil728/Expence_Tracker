import React from "react";
import {
  formatCurrency,
  formatDate,
  getCategoryColor,
  getTypeColor,
} from "../utils/helpers";

const TransactionTable = ({ transactions, onDelete, loading = false }) => {
  if (transactions.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8 text-center">
        <p className="text-gray-500 text-lg">
          No transactions found. Add one to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-100 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                Date
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                Title
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                Category
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                Type
              </th>
              <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">
                Amount
              </th>
              <th className="px-6 py-3 text-center text-sm font-semibold text-gray-700">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => (
              <tr
                key={transaction._id}
                className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
              >
                <td className="px-6 py-4 text-sm text-gray-600">
                  {formatDate(transaction.date)}
                </td>
                <td className="px-6 py-4">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">
                      {transaction.title}
                    </p>
                    {transaction.description && (
                      <p className="text-xs text-gray-500">
                        {transaction.description}
                      </p>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-full ${getCategoryColor(transaction.category)}`}
                  >
                    {transaction.category}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`text-sm font-semibold ${getTypeColor(transaction.type)}`}
                  >
                    {transaction.type === "Income" ? "+" : "-"}{" "}
                    {transaction.type}
                  </span>
                </td>
                <td
                  className={`px-6 py-4 text-right text-sm font-semibold ${
                    transaction.type === "Income"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {transaction.type === "Income" ? "+" : "-"}
                  {formatCurrency(transaction.amount)}
                </td>
                <td className="px-6 py-4 text-center">
                  <button
                    onClick={() => onDelete(transaction._id)}
                    disabled={loading}
                    className="text-red-600 hover:text-red-800 font-semibold text-sm disabled:opacity-50 transition-colors"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionTable;
