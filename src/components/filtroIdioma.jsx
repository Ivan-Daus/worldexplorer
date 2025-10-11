import { useState } from "react";

export default function FiltroIdioma({ datosPais, setIdiomaSeleccionada }) {
    const [idioma, setIdioma] = useState("");

    // Obtener todos los idiomas únicos
    const idiomasUnicos = datosPais.length > 0
        ? Array.from(
            new Set(
                datosPais
                    .map(pais => pais.languages ? Object.values(pais.languages) : [])
                    .flat() // aplanar arrays de idiomas
            )
        )
        : [];

    const handleChange = (e) => {
        setIdioma(e.target.value);
        setIdiomaSeleccionada(e.target.value);
    };

    return (
        <div className="w-full md:w-3/4  lg:w-3/4 mx-auto mt-4">
            <select
                className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={idioma}
                onChange={handleChange}
            >
                <option value="">Selecciona Idioma</option>
                {idiomasUnicos.map((idioma) => (
                    <option key={idioma} value={idioma}>
                        {idioma}
                    </option>
                ))}
            </select>
        </div>
    );
}
