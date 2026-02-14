import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { transactionAPI } from "../services/api";
import SummaryCards from "../components/SummaryCards";
import TransactionForm from "../components/TransactionForm";
import TransactionTable from "../components/TransactionTable";
import FilterBar from "../components/FilterBar";
import ChartComponent from "../components/ChartComponent";
import Navbar from "../components/Navbar";

const Dashboard = () => {
  const { isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [month, setMonth] = useState(new Date().toISOString().substring(0, 7));
  const [category, setCategory] = useState("");
  const [summary, setSummary] = useState({
    income: 0,
    expenses: 0,
    balance: 0,
  });
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
    }
  }, [isAuthenticated]);

  // Fetch transactions
  const fetchTransactions = async () => {
    setLoading(true);
    try {
      const response = await transactionAPI.getAll({
        month: month || undefined,
        category: category || undefined,
      });
      setTransactions(response.data.transactions);
      setSummary(response.data.summary);
    } catch (error) {
      console.error("Error fetching transactions:", error);
      alert("Error fetching transactions");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, [month, category]);

  // Add transaction
  const handleAddTransaction = async (data) => {
    setLoading(true);
    try {
      await transactionAPI.create(data);
      fetchTransactions();
    } catch (error) {
      console.error("Error adding transaction:", error);
      alert("Error adding transaction");
    } finally {
      setLoading(false);
    }
  };

  // Delete transaction
  const handleDeleteTransaction = async (id) => {
    if (window.confirm("Are you sure you want to delete this transaction?")) {
      setLoading(true);
      try {
        await transactionAPI.delete(id);
        fetchTransactions();
      } catch (error) {
        console.error("Error deleting transaction:", error);
        alert("Error deleting transaction");
      } finally {
        setLoading(false);
      }
    }
  };

  // Export to CSV
  const handleExport = async () => {
    try {
      const response = await transactionAPI.export();
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute(
        "download",
        `transactions_${new Date().toISOString().substring(0, 10)}.csv`,
      );
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error("Error exporting transactions:", error);
      alert("Error exporting transactions");
    }
  };

  return (
    <div
      className={
        darkMode ? "dark bg-gray-900 min-h-screen" : "bg-gray-50 min-h-screen"
      }
    >
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Summary Cards */}
        <SummaryCards
          income={summary.income}
          expenses={summary.expenses}
          balance={summary.balance}
        />

        {/* Charts */}
        <ChartComponent transactions={transactions} />

        {/* Add Transaction Form */}
        <TransactionForm onSubmit={handleAddTransaction} loading={loading} />

        {/* Filter Bar */}
        <FilterBar
          month={month}
          setMonth={setMonth}
          category={category}
          setCategory={setCategory}
          onExport={handleExport}
        />

        {/* Transactions Table */}
        <TransactionTable
          transactions={transactions}
          onDelete={handleDeleteTransaction}
          loading={loading}
        />
      </div>
    </div>
  );
};

export default Dashboard;
