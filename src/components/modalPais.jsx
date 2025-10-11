import { Dialog, Transition } from "@headlessui/react";
import { Fragment } from "react";
import ConversorMoneda from "./ConversorMoneda";

export default function ModalPais({ isOpen, onClose, pais,datos ,monedaSeleccionada  }) {
    if (!pais) return null;

    console.log(pais);
    const nombresFronteras = pais?.borders
    ? pais.borders
        .map(codigo => {
        const frontera = datos.find(p => p.cca3 === codigo);
        return frontera ? frontera.name.common : codigo;
    })
    .join(", "): "Ninguna";

    return (
        <Transition appear show={isOpen} as={Fragment}>
            <Dialog as="div" className="relative z-10" onClose={onClose}>
                {/* Fondo semitransparente */}
                <Transition.Child
                    as={Fragment}
                    enter="ease-out duration-300"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <div className="fixed inset-0 bg-black bg-opacity-25" />
                </Transition.Child>

                {/* Contenedor principal */}
                <div className="fixed inset-0 overflow-y-auto">
                    <div className="flex min-h-full items-center justify-center p-4 text-center">
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0 scale-95"
                            enterTo="opacity-100 scale-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100 scale-100"
                            leaveTo="opacity-0 scale-95"
                        >
                            <Dialog.Panel className="w-full max-w-3xl transform overflow-hidden rounded-xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                                <Dialog.Title className="text-lg font-bold text-gray-900 mb-3">
                                    {pais.translations?.spa?.common || pais.name.common}
                                </Dialog.Title>
                                
                                <div className="flex flex-col md:flex-row gap-6">
                                    <div className="flex-shrink-0"> 
                                        <img
                                            src={pais.flags.png}
                                            alt={pais.name.common}
                                            className="w-60 h-40 object-cover rounded mb-3"
                                        />
                                    </div>
                                    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
                                        <p><strong>Región:</strong> {pais.region}</p>
                                        <p><strong>Fronteras:</strong> {nombresFronteras}</p>
                                        <p><strong>Sub region: </strong>{pais.subregion || "N/A"}</p>
                                        <p><strong>Población:</strong> {pais.population.toLocaleString()}</p>
                                        <p><strong>Oficial: </strong>{pais.translations?.spa?.official || pais.name.official || "N/A"}</p>
                                        <p><strong>Idiomas:</strong>{" "}{pais.languages ? Object.values(pais.languages).join(", ") : "N/A"}</p>
                                        <p><strong>Capital: </strong>{pais.capital}</p>
                                        <p><strong>Moneda: </strong> {pais.currencies ? Object.values(pais.currencies)[0].name : "N/A"} -{pais.currencies? Object.keys(pais.currencies)[0]: "N/A"} </p>
                                    </div>
                                </div>
                                    <ConversorMoneda pais={pais} monedaDestino={monedaSeleccionada} />
                                    <br />
                                    <hr />

                                    {pais.latlng && (
                                        <div className="mt-4">
                                            <h3 className="text-lg font-semibold mb-2 text-center">Mapa</h3>
                                            <iframe
                                                title={`Mapa de ${pais.name.common}`}
                                                src={`https://www.openstreetmap.org/export/embed.html?bbox=${pais.latlng[1] - 5}%2C${pais.latlng[0] - 5}%2C${pais.latlng[1] + 5}%2C${pais.latlng[0] + 5}&layer=mapnik&marker=${pais.latlng[0]}%2C${pais.latlng[1]}`}
                                                className="w-full h-64 rounded-lg border"
                                            ></iframe>
                                        </div>
                                    )}
                                    
                                <div className="mt-4 flex justify-end">
                                    <button
                                        onClick={onClose}
                                        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
                                        Cerrar
                                    </button>
                                </div>
                            </Dialog.Panel>
                        </Transition.Child>
                    </div>
                </div>
            </Dialog>
        </Transition>
    );
}
