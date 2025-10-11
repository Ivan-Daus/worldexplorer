import { useState } from "react";

export default function FiltroRegion({ datosPais = [], setRegionSeleccionada }) {
    const [region, setRegion] = useState("");

    // Evitar error si aún no hay datos
    const regionesUnicas = datosPais.length > 0 ? Array.from(new Set(datosPais.map((pais) => pais.region).filter(Boolean))): [];
    //console.log("regiones unicas " , regionesUnicas);
    

    const handleChange = (e) => {
        const nuevaRegion = e.target.value;
        setRegion(nuevaRegion);
        setRegionSeleccionada(nuevaRegion);
    };
    
    return (
        <div className="w-full md:w-3/4 lg:w-3/4 mx-auto mt-4">
            <select
                value={region}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2">
                <option value="">Todas las regiones</option>
                {regionesUnicas.map((reg) => (
                    <option key={reg} value={reg}>
                        {reg}
                    </option>
                ))}
            </select>
        </div>
    );
}
