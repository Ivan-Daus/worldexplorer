import {  useState,useEffect  } from "react"

export default function Moneda (){
    const [datos,setDatos] = useState([]);

    useEffect(()=>{
        const apiData = async ()=>{
            try {
                const response = await fetch("https://api.fxratesapi.com/currencies");
                if (!response.ok) {
                    throw new Error(`Error http: ${response.status}`);
                }
                const data = await response.json();
                setDatos(data);
                console.log(data);
            } catch (error) {
                console.log(error);
            }
        }
        apiData();
    },[])
}