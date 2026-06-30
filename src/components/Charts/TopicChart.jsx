import { Pie } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'

ChartJS.register(ArcElement, Tooltip, Legend)

const PALETTE = [
  '#7c5cff', '#2dd4bf', '#a98bff', '#22d3ee', '#f472b6',
  '#facc15', '#34d399', '#fb923c', '#60a5fa', '#c084fc',
]

export default function TopicChart({ data }) {
  if (!data?.length) {
    return <p className="text-slate-500 text-sm">No solved problems yet.</p>
  }

  const top = data.slice(0, 10)

  const chartData = {
    labels: top.map((d) => d.tag),
    datasets: [
      {
        data: top.map((d) => d.count),
        backgroundColor: PALETTE,
        borderColor: '#161f2c',
        borderWidth: 2,
      },
    ],
  }

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
        labels: { color: '#cbd5e1', boxWidth: 12, padding: 14 },
      },
    },
  }

  return <Pie data={chartData} options={options} />
}
