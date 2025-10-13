#####  Documentación  ######

# World Explorer
Aplicación web para explorar países, ver información detallada, conversión de moneda.

## Descripción

- Visualizar información de países (bandera, población, región, capital, idiomas, moneda, etc.).
- Conversión de moneda de la moneda local a USD u otras seleccionadas.
- Gráficas de distribución de países por región.
- Gráficas de los 10 países más poblados.
- Filtros por región, idioma, nombre y moneda.

## Tecnologías utilizadas

- **Frontend:** React, Vite, TailwindCSS, Chart.js, @headlessui/react  
- **Backend:** Node.js, Express, node-fetch, cors  
- **Pruebas:** Vitest, Testing Library (React)  

## Instrucciones de uso 

- La aplicación puede visualizarse como una aplicacion de escritorio como en un dispositivo movil.
- La aplicación tiene cuatro filtros, por region, idioma, pais, población.
- Alado de los filtros contiene un selector de moneda donde tiene los códigos de moneda lo cual 
    cuando se haga la conversion de moneda se hara en la moneda que seleccionaste por default esta en USD.
- Al seleccionar un pais se abrira un modal con información detallada, en el conversor de moneda recoerdemos que la moneda esta
    por default en USD pero si prefieres otra conversion diferente deberas ir al selector de moneda y seleccionar la moneda de tu preferencia, 
    y un mapa de la ubicación del país.
- debajo de la sección de los paises podemos ver dos secciones con graficas de la distribución de paises, otra con los 10 paises mas poblados.

## Decisiones técnicas 
- Se realizo un archivo por compoente para tener un mejor mantenimiento.
- En el caso de de la api  FXRatesAPI se hizo del lado del back-end para porque la api bloquea las solictudes del front-end.

## Mejoras 
- Mas personalizables los componentes
