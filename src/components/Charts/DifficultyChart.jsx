import { Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend)

export default function DifficultyChart({ data }) {
  if (!data?.length) {
    return <p className="text-slate-500 text-sm">No solved problems with ratings yet.</p>
  }

  const chartData = {
    labels: data.map((d) => d.rating),
    datasets: [
      {
        label: 'Problems Solved',
        data: data.map((d) => d.count),
        backgroundColor: '#7c5cff',
        hoverBackgroundColor: '#2dd4bf',
        borderRadius: 6,
      },
    ],
  }

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
    },
    scales: {
      x: {
        ticks: { color: '#94a3b8' },
        grid: { color: 'rgba(148,163,184,0.08)' },
      },
      y: {
        beginAtZero: true,
        ticks: { color: '#94a3b8', precision: 0 },
        grid: { color: 'rgba(148,163,184,0.08)' },
      },
    },
  }

  return <Bar data={chartData} options={options} />
}
