import React from "react";
import { formatCurrency } from "../utils/helpers";

const SummaryCards = ({ income, expenses, balance }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {/* Income Card */}
      <div className="bg-green-50 rounded-lg p-6 border border-green-200 hover:shadow-lg transition-shadow">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm font-semibold">Total Income</p>
            <p className="text-3xl font-bold text-green-600 mt-2">
              {formatCurrency(income)}
            </p>
          </div>
          <div className="text-5xl text-green-200">📈</div>
        </div>
      </div>

      {/* Expenses Card */}
      <div className="bg-red-50 rounded-lg p-6 border border-red-200 hover:shadow-lg transition-shadow">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm font-semibold">
              Total Expenses
            </p>
            <p className="text-3xl font-bold text-red-600 mt-2">
              {formatCurrency(expenses)}
            </p>
          </div>
          <div className="text-5xl text-red-200">📉</div>
        </div>
      </div>

      {/* Balance Card */}
      <div
        className={`rounded-lg p-6 border hover:shadow-lg transition-shadow ${
          balance >= 0
            ? "bg-blue-50 border-blue-200"
            : "bg-orange-50 border-orange-200"
        }`}
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm font-semibold">Balance</p>
            <p
              className={`text-3xl font-bold mt-2 ${
                balance >= 0 ? "text-blue-600" : "text-orange-600"
              }`}
            >
              {formatCurrency(balance)}
            </p>
          </div>
          <div className="text-5xl">{balance >= 0 ? "💰" : "⚠️"}</div>
        </div>
      </div>
    </div>
  );
};

export default SummaryCards;
