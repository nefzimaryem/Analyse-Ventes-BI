import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { formatCurrency } from '../services/api';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const chartColors = {
  gradient: [
    'rgba(102, 126, 234, 0.8)',
    'rgba(118, 75, 162, 0.8)',
    'rgba(255, 99, 132, 0.8)',
    'rgba(75, 192, 192, 0.8)',
    'rgba(255, 206, 86, 0.8)'
  ]
};

function ProductsChart({ data }) {
  if (!data || data.length === 0) return null;

  const labels = data.map(item => item.nom);
  const revenues = data.map(item => parseFloat(item.revenue_total));

  const chartData = {
    labels,
    datasets: [
      {
        label: 'Revenu total (€)',
        data: revenues,
        backgroundColor: chartColors.gradient,
        borderColor: chartColors.gradient.map(c => c.replace('0.8', '1')),
        borderWidth: 2
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            return formatCurrency(context.parsed.y);
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function (value) {
            return formatCurrency(value);
          }
        }
      }
    }
  };

  return (
    <div className="chart-container half">
      <h2>🏆 Ventes par Produit</h2>
      <Bar data={chartData} options={options} />
    </div>
  );
}

export default ProductsChart;

