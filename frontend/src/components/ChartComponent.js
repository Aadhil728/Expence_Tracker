import React, { useState, useEffect } from "react";
import { Pie, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend,
  BarElement,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend,
  BarElement,
);

const ChartComponent = ({ transactions }) => {
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    if (transactions.length === 0) return;

    // Calculate category-wise expenses
    const categoryData = {};
    transactions.forEach((t) => {
      if (t.type === "Expense") {
        categoryData[t.category] = (categoryData[t.category] || 0) + t.amount;
      }
    });

    const pieChartData = {
      labels: Object.keys(categoryData),
      datasets: [
        {
          data: Object.values(categoryData),
          backgroundColor: [
            "#FF6384",
            "#36A2EB",
            "#FFCE56",
            "#4BC0C0",
            "#9966FF",
            "#FF9F40",
          ],
          borderColor: "#fff",
          borderWidth: 2,
        },
      ],
    };

    // Calculate monthly income vs expenses
    const monthlyData = {};
    transactions.forEach((t) => {
      const month = new Date(t.date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
      });

      if (!monthlyData[month]) {
        monthlyData[month] = { income: 0, expense: 0 };
      }

      if (t.type === "Income") {
        monthlyData[month].income += t.amount;
      } else {
        monthlyData[month].expense += t.amount;
      }
    });

    const months = Object.keys(monthlyData);
    const barChartData = {
      labels: months,
      datasets: [
        {
          label: "Income",
          data: months.map((m) => monthlyData[m].income),
          backgroundColor: "#10B981",
        },
        {
          label: "Expenses",
          data: months.map((m) => monthlyData[m].expense),
          backgroundColor: "#EF4444",
        },
      ],
    };

    setChartData({
      pie: pieChartData,
      bar: barChartData,
    });
  }, [transactions]);

  if (!chartData) {
    return null;
  }

  const pieChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          padding: 15,
          font: {
            size: 12,
          },
        },
      },
    },
  };

  const barChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    indexAxis: "x",
    plugins: {
      legend: {
        position: "top",
        labels: {
          padding: 15,
          font: {
            size: 12,
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      {/* Pie Chart */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">
          Expenses by Category
        </h3>
        <div className="relative w-full" style={{ height: "320px" }}>
          <Pie data={chartData.pie} options={pieChartOptions} />
        </div>
      </div>

      {/* Bar Chart */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">
          Monthly Income vs Expenses
        </h3>
        <div className="relative w-full" style={{ height: "320px" }}>
          <Bar data={chartData.bar} options={barChartOptions} />
        </div>
      </div>
    </div>
  );
};

export default ChartComponent;
