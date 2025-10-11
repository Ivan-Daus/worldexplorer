export default function FiltroMoneda({ datosPais, setMonedaSeleccionada }) {
    // Obtenemos todas las monedas únicas
    const monedasUnicas = datosPais.length > 0
        ? Array.from(
            new Set(
                datosPais.flatMap(pais =>
                    pais.currencies ? Object.keys(pais.currencies) : []
                )
            )
        )
        : [];

    return (
        <div className="w-full md:w-3/4  lg:w-3/4 mx-auto mt-4">
            <select
                className="w-full border-gray-300 rounded-lg p-2 focus:outline-none"
                onChange={(e) => setMonedaSeleccionada(e.target.value)}
            >
                <option value="USD">Selecciona moneda</option>
                {monedasUnicas.map((moneda) => (
                    <option key={moneda} value={moneda}>{moneda}</option>
                ))}
            </select>
        </div>
    );
}
