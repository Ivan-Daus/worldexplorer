import { Pie } from "react-chartjs-2";
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function GraficaPaisesRegion({ datos }) {
    if (!datos || datos.length === 0) return <p>Cargando datos...</p>;

    // Contar países por región
    const regiones = datos.reduce((acc, pais) => {
        if (pais.region) {
            acc[pais.region] = (acc[pais.region] || 0) + 1;
        }
        return acc;
    }, {});

    const labels = Object.keys(regiones);
    const valores = Object.values(regiones);

    // Paleta de colores
    const colores = [
        "#3B82F6", // Azul
        "#10B981", // Verde
        "#F59E0B", // Amarillo
        "#EF4444", // Rojo
        "#8B5CF6", // Violeta
        "#06B6D4", // Cian
        "#F472B6", // Rosa
    ];

    const data = {
        labels,
        datasets: [
            {
                data: valores,
                backgroundColor: colores.slice(0, labels.length),
                borderColor: "#fff",
                borderWidth: 2,
            },
        ],
    };

    const options = {
        plugins: {
            legend: {
                position: "bottom",
                labels: { color: "#111", font: { size: 12 } },
            },
        },
        responsive: true,
        maintainAspectRatio: false
    };

    return (
        <div className="p-4 h-[440px]">
            <h3 className="text-center font-semibold mb-2">Distribución de países por región</h3>
            <Pie data={data} options={options} />
        </div>
    );
}
