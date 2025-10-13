import { useState, useEffect } from "react";
import InfoPais from "./components/apiPais";
import FiltroNombre from "./components/filtroNombre";
import FiltroRegion from "./components/filtroRegion";
import FiltroIdioma from "./components/filtroIdioma";
import FiltroPoblacion from "./components/filtroPoblacion";
import ModalPais from "./components/modalPais";
import FiltroMoneda from "./components/FiltroMoneda";
import GraficaPaisesPoblacion from "./components/GraficaPaisesPoblacion";
import GraficaPaisesRegion from "./components/GraficaPaisesRegion";


function App() {
  const [datos, setDatos] = useState([]);
  const [paisSeleccionado, setPaisSeleccionado] = useState(null);
  const [regionSeleccionada, setRegionSeleccionada] = useState("");
  const [IdiomaSeleccionada, setIdiomaSeleccionada] = useState("");
  const [ordenPoblacion, setOrdenPoblacion] = useState(""); // asc | desc
  // modal
  const [paisModal, setPaisModal] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [monedaSeleccionada, setMonedaSeleccionada] = useState("USD"); // Por defecto USD

const fetchPaisDetalle = async (nombrePais) => {
  try {
    const res = await fetch(
      `https://restcountries.com/v3.1/name/${nombrePais}?fullText=true`
    );
    if (!res.ok) throw new Error("Error al cargar datos del país");
    const data = await res.json();
    setPaisModal(data[0]); // Ahora sí será el país correcto
  } catch (err) {
    console.error(err);
  }
};


  useEffect(() => {
    const apiData = async () => {
      try {
        //https://restcountries.com/v3.1/all?fields=name,flags,region,cca3
        //https://restcountries.com/v3.1/name/mexico?fullText=true
        
        const response = await fetch(
          "https://restcountries.com/v3.1/all?fields=name,flags,region,cca3,population,languages,currencies"
        );
        if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);
        const data = await response.json();
        setDatos(data);
        console.log("Set datos: ", setDatos(data))
      } catch (err) {
        console.error("Error:", err);
      }
    };
    

    apiData();
  }, []);

  // Filtrar y ordenar todos los países antes de pasarlos a InfoPais
  let paisesFiltrados = datos
    .filter(pais => paisSeleccionado ? pais.name.common === paisSeleccionado.name.common : true)
    .filter(pais => regionSeleccionada ? pais.region === regionSeleccionada : true)
    .filter(pais => IdiomaSeleccionada ? pais.languages && Object.values(pais.languages).includes(IdiomaSeleccionada) : true)
    ;
  // Ordenar por población
  if (ordenPoblacion === "asc") {
    paisesFiltrados.sort((a, b) => a.population - b.population);
  } else if (ordenPoblacion === "desc") {
    paisesFiltrados.sort((a, b) => b.population - a.population);
  }
  
  console.log("pais seleccionado: " , paisesFiltrados);

  return (
    <>
      <div className="bg-slate-700 p-3 grid sm:grid-cols-5 lg:grid-cols-5">
        <FiltroRegion datosPais={datos} setRegionSeleccionada={setRegionSeleccionada} />
        <FiltroIdioma datosPais={datos} setIdiomaSeleccionada={setIdiomaSeleccionada} />
        <FiltroNombre datosPais={datos} setPaisSeleccionado={setPaisSeleccionado} />
        <FiltroPoblacion ordenPoblacion={ordenPoblacion} setOrdenPoblacion={setOrdenPoblacion} />
        <FiltroMoneda datosPais={datos} setMonedaSeleccionada={setMonedaSeleccionada} />
      </div>
      
      <div className="grid grid-cols-10 gap-3 m-2" >
        
        <div className="col-span-10 mx-10 lg:col-span-7 bg-white border-2 border-gray-300 rounded-tl-lg rounded-br-lg">
            <InfoPais className="" datosPais={paisesFiltrados} paisSeleccionado={paisSeleccionado} 
            onCardClick={(pais) => {
            fetchPaisDetalle(pais.name.common);
            setIsModalOpen(true);
            }}/>
        </div>
        
        {/* grafica PASTEL */}
        <div className="col-span-10 lg:col-span-3 row-span-1 border-2 border-gray-300 bg-white rounded-tl-lg rounded-br-lg shadow-xl">
          <GraficaPaisesRegion className="" datos={datos} />
        </div>
        
        <div className="col-span-10 sm:col-span-10 bg-white border border-gray-300 rounded-tl-lg rounded-br-lg shadow-xl">
          <GraficaPaisesPoblacion className="" datos={datos} />
        </div>
      </div>
      
      {/* #######  MODAL  ###################################################################################33 */}
      <ModalPais isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}
        pais={paisModal}
        datos={datos}
        monedaSeleccionada={monedaSeleccionada}/>
    </>
  );
}

export default App;
