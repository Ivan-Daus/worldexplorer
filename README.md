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

- La aplicación puede visualizarse como una aplicación de escritorio como en un dispositivo móvil.
-La aplicación tiene cuatro filtros, por región, idioma, país, población.
- Alado de los filtros contiene un selector de moneda donde tiene los códigos de moneda lo cual cuando 
    se haga la conversión de     moneda  se hará en la moneda que seleccionaste por default está en USD.
- Al seleccionar un país se abrirá un modal con información detallada, en el conversor de moneda recordemos que la moneda esta
    por default en USD pero si prefieres otra conversión diferente deberá ir al selector de moneda y seleccionar la moneda de tu preferencia, y un mapa de la ubicación del país.

-debajo de la sección de los países podemos ver dos secciones con graficas de la distribución de países, otra con los 10 países más poblados.

## Decisiones técnicas 
- Se realizo un archivo por componente para tener un mejor mantenimiento.
- En el caso del api FXRatesAPI se hizo del lado del back-end para porque el api bloquea las solicitudes del front-end.

## Mejoras 
- Más personalizables los componentes
