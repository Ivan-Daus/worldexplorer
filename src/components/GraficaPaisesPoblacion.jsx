import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function GraficaPaisesPoblacion({ datos }) {
    if (!datos || datos.length === 0) return <p>Cargando datos...</p>;

    // Top 10 países más poblados
    const top10 = [...datos]
        .sort((a, b) => b.population - a.population)
        .slice(0, 10);

    const labels = top10.map(p => p.name.common);
    const valores = top10.map(p => p.population);

    const data = {
        responsive: true,
        maintainAspectRatio: false,
        labels,
        datasets: [
            {
                label: "Población",
                data: valores,
                backgroundColor: "rgba(34, 197, 94, 0.6)", // verde Tailwind
                borderColor: "rgba(34, 197, 94, 1)",
                borderWidth: 1,
            },
        ],
    };

    return (
        <div className="">
            <h3 className="text-center font-semibold mb-2">Top 10 países más poblados</h3>
            <Bar data={data} />
        </div>
    );
}
