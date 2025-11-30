import React, { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

function Summary() {
  const [summary, setSummary] = useState({ total: 0, present: 0, absent: 0 });

  useEffect(() => {
    fetchSummary();
  }, []);

  const fetchSummary = async () => {
    const res = await fetch("http://localhost:5000/api/summary");
    const data = await res.json();
    setSummary(data);
  };

  const data = {
    labels: ["Total Students", "Present", "Absent"],
    datasets: [
      {
        label: "Count",
        data: [summary.total, summary.present, summary.absent],
        backgroundColor: ["#2d6cdf", "#28a745", "#dc3545"], // Blue, Green, Red
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    scales: {
      y: { beginAtZero: true },
    },
  };

  return (
    <div>
      <h2>Attendance Summary</h2>

      <Bar data={data} options={options} />
    </div>
  );
}

export default Summary;
