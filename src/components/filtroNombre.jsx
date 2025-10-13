import { useState } from "react";
import { Combobox } from "@headlessui/react";

export default function FiltroNombre({ datosPais, setPaisSeleccionado }) {
    //console.log("datos para el select", datosPais );
    
    const [query, setQuery] = useState("");
    const [selected, setSelected] = useState(null);

    const filteredPaises =
        query === ""
            ? datosPais
            : datosPais.filter((pais) =>
                pais.name.common.toLowerCase().includes(query.toLowerCase())
            );
            
    // Actualiza la selección hacia el componente padre
    const handleSelect = (pais) => {
        setSelected(pais);
        setPaisSeleccionado(pais);
    };

    return (
        <div className="w-full md:w-3/4 lg:w-3/4 mx-auto mt-4">
            <Combobox value={selected} onChange={handleSelect}>
                <div className="relative">
                    <Combobox.Input
                        className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2"
                        onChange={(e) => setQuery(e.target.value)}
                        displayValue={(pais) => (pais ? pais.name.common : "")}
                        placeholder="Selecciona un país"
                    />
                    <Combobox.Options className="absolute mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 z-10">
                        {filteredPaises.length === 0 && (
                            <div className="cursor-default select-none px-4 py-2 text-gray-700">
                                No hay resultados.
                            </div>
                        )}
                        {filteredPaises.map((pais) => (
                            <Combobox.Option
                                key={pais.cca3}
                                value={pais}
                                className={({ active }) =>
                                    `flex items-center gap-2 cursor-pointer select-none px-4 py-2 ${active ? "bg-blue-500 text-white" : "text-gray-900"
                                    }`
                                }
                            >
                                <img
                                    src={pais.flags.png}
                                    alt={pais.name.common}
                                    className="w-6 h-4 object-cover rounded-sm"
                                />
                                <span>{pais.name.common}</span>
                            </Combobox.Option>
                        ))}
                    </Combobox.Options>
                </div>
            </Combobox>
        </div>
    );
}