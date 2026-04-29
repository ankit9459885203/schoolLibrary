import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = () => {
  const [stats, setStats] = useState({});
  const [chart, setChart] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = localStorage.getItem("token");

        // 🔥 Dashboard stats
        const dashboardRes = await axios.get(
          "http://localhost:3000/admin/dashboard",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        // 🔥 Chart data
        const chartRes = await axios.get(
          "http://localhost:3000/admin/chart",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        setStats(dashboardRes.data.body);
        setChart(chartRes.data);

      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) return <p className="text-center mt-4">Loading...</p>;

  //  Chart config
  const data = {
    labels: chart?.categories,
    datasets: [
      {
        label: "Students",
        data: chart?.data.students,
        backgroundColor: "rgba(54, 162, 235, 0.6)",
      },
      {
        label: "Books",
        data: chart?.data.books,
        backgroundColor: "rgba(255, 99, 132, 0.6)",
      },
    ],
  };

  return (
    <div className="container mt-4">

      <h2 className="mb-4 text-center">Admin Dashboard</h2>

      {/* 🔥 Stats Cards */}
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="card text-center shadow">
            <div className="card-body">
              <h5>Students</h5>
              <h3>{stats.students}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card text-center shadow">
            <div className="card-body">
              <h5>Librarians</h5>
              <h3>{stats.librarians}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card text-center shadow">
            <div className="card-body">
              <h5>Books</h5>
              <h3>{stats.books}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card text-center shadow">
            <div className="card-body">
              <h5>Borrowings</h5>
              <h3>{stats.borrowings}</h3>
            </div>
          </div>
        </div>
      </div>

      {/* 📊 Chart */}
      <div className="card shadow">
        <div className="card-body">
          <h5 className="mb-3 text-center">Monthly Overview</h5>
          {chart && <Bar data={data} />}
        </div>
      </div>

    </div>
  );
};

export default Dashboard;