import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Pie } from "react-chartjs-2";
import { Chart, ArcElement, Tooltip, Legend } from "chart.js";

Chart.register(ArcElement, Tooltip, Legend);

const Dashboard = () => {
  const navigate = useNavigate();
  const userName = localStorage.getItem("userName");
  const userId = localStorage.getItem("userId");

  const [expenses, setExpenses] = useState([]);

  const [todayTotal, setTodayTotal] = useState(0);
  const [yesterdayTotal, setYesterdayTotal] = useState(0);
  const [last7DaysTotal, setLast7DaysTotal] = useState(0);
  const [last30DaysTotal, setLast30DaysTotal] = useState(0);
  const [currentYearTotal, setCurrentYearTotal] = useState(0);
  const [grandTotal, setGrandTotal] = useState(0);

  useEffect(() => {
    if (!userId) {
      navigate("/login");
    } else {
      fetchExpenses();
    }
  }, []);

  const fetchExpenses = async () => {
    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/manage_expense/${userId}/`
      );
      const data = await response.json();
      setExpenses(data); // ✅ Important
      calculateTotals(data);
    } catch (error) {
      console.error("Error fetching expense:", error);
    }
  };

  const calculateTotals = (data) => {
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    const last7Days = new Date();
    last7Days.setDate(today.getDate() - 7);

    const last30Days = new Date();
    last30Days.setDate(today.getDate() - 30);

    const currentYear = today.getFullYear();

    let todaySum = 0,
      yesterdaySum = 0,
      last7Sum = 0,
      last30Sum = 0,
      yearSum = 0,
      grandSum = 0;

    data.forEach((item) => {
      const expenseDate = new Date(item.ExpenseDate);
      const amount = parseFloat(item.ExpenseCost) || 0;

      if (expenseDate.toDateString() === today.toDateString())
        todaySum += amount;

      if (expenseDate.toDateString() === yesterday.toDateString())
        yesterdaySum += amount;

      if (expenseDate >= last7Days) last7Sum += amount;

      if (expenseDate >= last30Days) last30Sum += amount;

      if (expenseDate.getFullYear() === currentYear)
        yearSum += amount;

      grandSum += amount;
    });

    setTodayTotal(todaySum);
    setYesterdayTotal(yesterdaySum);
    setLast7DaysTotal(last7Sum);
    setLast30DaysTotal(last30Sum);
    setCurrentYearTotal(yearSum);
    setGrandTotal(grandSum);
  };

  // ✅ Pie Chart Data
  const pieData = {
    labels: expenses.map((exp) => exp.ExpenseItem),
    datasets: [
      {
        label: "Expense Cost",
        data: expenses.map((exp) =>
          parseFloat(exp.ExpenseCost)
        ),
        backgroundColor: [
          "#FF6384",
          "#36A2EB",
          "#FFCE56",
          "#4BC0C0",
          "#9966FF",
          "#FF9F40",
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="container mt-4">
      <div className="text-center mb-4">
        <h2>Welcome, {userName}</h2>
        <p className="text-muted">
          Here's your expenses overview
        </p>
      </div>

      {/* Cards */}
      <div className="row g-4">
        <Card title="Today's Expense" value={todayTotal} color="primary" />
        <Card title="Yesterday's Expense" value={yesterdayTotal} color="secondary" />
        <Card title="Last 7 Days" value={last7DaysTotal} color="success" />
        <Card title="Last 30 Days" value={last30DaysTotal} color="warning" />
        <Card title="Current Year" value={currentYearTotal} color="info" />
        <Card title="Total Expense" value={grandTotal} color="danger" />
      </div>

      {/* Pie Chart */}
      <div className="mt-5" style={{ width: "400px" }}>
        <h4>Expense Distribution</h4>
        <Pie data={pieData} />
      </div>
    </div>
  );
};

const Card = ({ title, value, color }) => (
  <div className="col-md-4">
    <div
      className={`card bg-${color} text-white text-center shadow`}
      style={{ height: "150px" }}
    >
      <div className="card-body d-flex flex-column justify-content-center">
        <h6>{title}</h6>
        <h4>₹ {value}</h4>
      </div>
    </div>
  </div>
);

export default Dashboard;