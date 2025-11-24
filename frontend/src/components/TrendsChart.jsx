import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const chartColors = {
  primary: 'rgba(102, 126, 234, 0.8)',
  accent: 'rgba(255, 99, 132, 0.8)'
};

function TrendsChart({ data }) {
  if (!data || data.length === 0) return null;

  const labels = data.map(item => {
    const date = new Date(item.mois + '-01');
    return date.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });
  });

  const revenues = data.map(item => parseFloat(item.revenue_total));
  const quantities = data.map(item => parseInt(item.quantite_vendue));

  const chartData = {
    labels,
    datasets: [
      {
        label: "Chiffre d'affaires (€)",
        data: revenues,
        borderColor: chartColors.primary,
        backgroundColor: chartColors.primary.replace('0.8', '0.1'),
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        yAxisID: 'y'
      },
      {
        label: 'Quantité vendue',
        data: quantities,
        borderColor: chartColors.accent,
        backgroundColor: chartColors.accent.replace('0.8', '0.1'),
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        yAxisID: 'y1'
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        display: true,
        position: 'top'
      },
      tooltip: {
        mode: 'index',
        intersect: false
      }
    },
    scales: {
      y: {
        type: 'linear',
        display: true,
        position: 'left',
        title: {
          display: true,
          text: "Chiffre d'affaires (€)"
        }
      },
      y1: {
        type: 'linear',
        display: true,
        position: 'right',
        title: {
          display: true,
          text: 'Quantité'
        },
        grid: {
          drawOnChartArea: false
        }
      }
    }
  };

  return (
    <div className="chart-container">
      <h2>📈 Tendance des Ventes par Mois</h2>
      <Line data={chartData} options={options} />
    </div>
  );
}

export default TrendsChart;

