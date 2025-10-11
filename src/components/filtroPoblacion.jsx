export default function FiltroPoblacion({ ordenPoblacion, setOrdenPoblacion }) {
    const handleChange = (e) => {
        setOrdenPoblacion(e.target.value);
    };
    
    return (
        <div className="w-full md:w-3/4 lg:w-3/4 mx-auto mt-4">
            <select
                className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={ordenPoblacion}
                onChange={handleChange}
            >
                <option value="">Ordenar por población</option>
                <option value="asc">Menor a mayor</option>
                <option value="desc">Mayor a menor</option>
            </select>
        </div>
    );
}
