import React from "react"
import { useState, useEffect } from "react";
import { Dialog } from "@headlessui/react";


export default function InfoPais({ datosPais = [], paisSeleccionado,onCardClick }) {
    console.log("###### Componente de info pais  ############################################################")
    console.log(datosPais)
    console.log(paisSeleccionado)
    console.log("##################################################################")


    const mostrarDatos = paisSeleccionado ? [paisSeleccionado] : datosPais;
    
    if (!mostrarDatos || mostrarDatos.length === 0) {
        return <p className="text-center mt-4">Cargando países...</p>;
    }
    
    return (
        <div className="p-4 flex flex-wrap  justify-around gap-3 max-h-[450px] overflow-auto border rounded-lg">
            {mostrarDatos.map((pais) => (
                <div 
                    key={pais.cca3}
                    onClick={() => onCardClick && onCardClick(pais)}
                    className="bg-slate-300 border border-gray-300 rounded-lg p-3 w-40 shadow-xl text-center flex flex-col items-center">
                    <img src={pais.flags.png} alt={pais.name.common} className="w-12 h-8 mb-2 object-cover rounded-sm"/>
                    
                    <span className="font-bold text-lg">{pais.name.common}</span>
                    
                    <p className="text-sm font-normal"> 
                        <span className="font-bold"> Región: </span>  {pais.region}
                    </p>
                    <p className="text-sm font-normal">
                        <span className="font-bold">Idioma: </span>
                        {pais.languages ? Object.values(pais.languages).join(", ") : "N/A"}
                    </p>
                    <span className="text-sm font-normal">
                        <span className="font-bold">Población: </span>
                        {(pais.population / 1_000_000).toFixed(1)} millones</span>
                </div>
            ))}
        </div>
    );

}
