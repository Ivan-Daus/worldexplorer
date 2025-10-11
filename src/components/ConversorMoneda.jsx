import React, { useState } from "react";

export default function ConversorMoneda({ pais, monedaDestino }) {
    const [monto, setMonto] = useState("");
    const [resultado, setResultado] = useState(null);
    const [error, setError] = useState(null);

    const handleConvertir = async () => {
        try {
            const monedaLocal = Object.keys(pais.currencies)[0]; // moneda del país
            const res = await fetch(
                `http://localhost:3001/convert?from=${monedaLocal}&to=${monedaDestino}&amount=${monto}`
            );
            if (!res.ok) throw new Error("Error al conectar con el servidor");
            const data = await res.json();
            if (data.result) {
                setResultado(data.result);
                setError(null);
            } else {
                throw new Error("No se pudo obtener la conversión");
            }
        } catch (err) {
            console.error("Error al convertir moneda:", err);
            setError(err.message);
            setResultado(null);
        }
    };

    return (
        <div className="mt-6 border-t pt-4">
            <h3 className="text-lg font-semibold mb-2 text-center">Conversor de Moneda</h3>
            <div className="flex flex-col items-center gap-2">
                <input
                    type="number"
                    value={monto}
                    onChange={(e) => setMonto(e.target.value)}
                    placeholder={`Cantidad en ${Object.keys(pais.currencies)[0]}`}
                    className="border p-2 rounded w-40 text-center"
                />
                <button onClick={handleConvertir} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                    Convertir a {monedaDestino}
                </button>
                {resultado && <p className="mt-2 text-green-600 font-semibold">{monto} {Object.keys(pais.currencies)[0]} = {resultado.toFixed(2)} {monedaDestino}</p>}
                {error && <p className="text-red-600 text-sm">{error}</p>}
            </div>
        </div>
    );
}

