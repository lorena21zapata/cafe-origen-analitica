Café Origen — Motor de análisis de ventas

Versión: v0.1

Descripción

Café Origen es un proyecto desarrollado en JavaScript con Node.js que permite analizar los registros de ventas de una cafetería y generar un reporte de negocio directamente en la consola.

El sistema procesa un conjunto de datos almacenado en un arreglo de objetos y utiliza funciones de análisis para calcular indicadores comerciales, agrupar información y presentar resultados de manera organizada.

Funcionalidades

El motor permite:

Calcular el valor individual de cada venta.

Obtener el total vendido.

Calcular las unidades vendidas.

Identificar la venta de mayor valor.

Calcular el ticket promedio considerando únicamente las ventas válidas.

Consultar las ventas de una ciudad específica.

Agrupar las ventas por ciudad.

Calcular las unidades vendidas por producto.

Identificar los tres productos con mayor valor de ventas.

Consultar el resumen de ventas de una fecha específica.

Controlar consultas sin ventas para evitar resultados NaN.

Tecnologías utilizadas

JavaScript.

Node.js.

Git y GitHub.

Estructura del proyecto

cafe-origen-analitica/
│
├── src/
│   ├── datos.js
│   ├── analitica.js
│   ├── explorar.js
│   ├── reporte.js
│   └── verificar.js
│
├── bitacora.md
└── README.md

¿Cómo ejecutar el proyecto?

Clonar el repositorio:

git clone URL_DEL_REPOSITORIO

Ingresar a la carpeta:

cd cafe-origen-analitica

Ejecutar el reporte:

node src/reporte.js

Ejecutar las verificaciones:

node src/verificar.js

No se requieren dependencias externas para ejecutar esta versión.

¿Qué preguntas responde el sistema?

¿Cuánto dinero se vendió en total?

¿Cuántas unidades se vendieron?

¿Cuál fue la venta de mayor valor?

¿Cuál es el ticket promedio?

¿Qué ciudad generó más ventas?

¿Cuántas unidades se vendieron por producto?

¿Cuáles son los tres productos con mayor valor de ventas?

¿Cuánto se vendió en una fecha determinada?

¿Qué sucede cuando se consulta un día sin ventas?

Tratamiento de datos

El sistema normaliza los nombres de las ciudades para evitar agrupaciones duplicadas por diferencias de mayúsculas o espacios exteriores.

También controla las fechas sin ventas, evitando realizar divisiones entre cero al calcular el ticket promedio.

Versión 0.1

Esta versión integra las funciones de análisis con un reporte de negocio por consola y pruebas de verificación para los problemas de agrupación de ciudades y cálculo del ticket promedio.

Proyecto desarrollado con fines de aprendizaje de algoritmia y JavaScript.

Café Origen — Motor de análisis de ventas
Versión: v1.0
Descripción
Café Origen es un motor de análisis de ventas desarrollado en JavaScript con Node.js. Su propósito es procesar registros comerciales de una cafetería y generar reportes que faciliten la toma de decisiones mediante indicadores, agrupaciones y análisis de comportamiento de clientes y productos.

El sistema permite trabajar tanto con un conjunto de datos de ventas de ejemplo como con cantidades variables de registros generados automáticamente.
Funcionalidades
El motor permite:
- Calcular el valor individual de cada venta.
- Obtener el total vendido y las unidades comercializadas.
- Identificar la venta de mayor valor.
- Calcular el ticket promedio.
- Agrupar las ventas por ciudad.
- Calcular las unidades vendidas por producto.
- Identificar los tres productos con mayor valor de ventas.
- Consultar las ventas de una fecha específica.
- Identificar clientes recurrentes.
- Encontrar el producto estrella de cada ciudad.
- Sugerir combinaciones de productos para regalos.
- Identificar el primer cliente que realizó una sola compra.
- Encontrar la mejor semana de ventas mediante la técnica de ventana deslizante.
- Buscar combinaciones de productos que se ajusten a un presupuesto.
Tecnologías utilizadas
- JavaScript.
- Node.js.
- Git y GitHub.
Se utilizan estructuras y herramientas del lenguaje como arreglos, objetos, ciclos, funciones, Map, Set, métodos de arreglos y process.argv.
Estructura del proyecto

```text
cafe-origen-analitica/
│
├── src/
│   ├── analitica.js
│   ├── catalogo.js
│   ├── datos.js
│   ├── explorar.js
│   ├── generador.js
│   ├── medir.js
│   ├── reporte_v0_1.js
│   ├── reporte.js
│   └── verificar.js
│
├── bitacora.md
├── README.md
└── RENDIMIENTO.md
```

Descripción de los archivos

- `analitica.js`: contiene las funciones encargadas de procesar y analizar los datos de ventas.
- `catalogo.js`: almacena los productos y sus precios.
- `datos.js`: contiene los registros originales de ventas y los datos diarios utilizados para el análisis semanal.
- `explorar.js`: permite explorar y examinar la estructura de los datos.
- `generador.js`: genera registros de ventas para realizar pruebas con diferentes volúmenes de información.
- `medir.js`: permite probar funciones y medir su rendimiento.
- `reporte_v0_1.js`: conserva la versión inicial del reporte para realizar comparaciones de rendimiento.
- `reporte.js`: integra las funciones y presenta los resultados del análisis en la consola.
- `verificar.js`: contiene pruebas de verificación de las funciones.
- `bitacora.md`: registra el proceso de desarrollo, las pruebas y las decisiones tomadas durante los MiniRetos.
- `README.md`: contiene la documentación general del proyecto.
- `RENDIMIENTO.md`: documenta las complejidades algorítmicas, mediciones y estrategias de optimización.
Requisitos
- Tener instalado Node.js.
- Tener Git instalado para clonar el repositorio.
No se requieren dependencias externas para ejecutar el proyecto.
¿Cómo ejecutar el proyecto?
1. Clonar el repositorio
git clone URL_DEL_REPOSITORIO
2. Ingresar a la carpeta
cd cafe-origen-analitica
3. Ejecutar el reporte con los datos originales
node src/reporte.js
4. Ejecutar el reporte con ventas generadas
Se puede indicar la cantidad de registros que se desea analizar mediante un argumento:
node src/reporte.js 10000
Por ejemplo, para generar y analizar 100.000 ventas:
node src/reporte.js 100000
¿Qué preguntas de negocio responde?
Sobre las ventas:
- ¿Cuánto dinero se vendió en total?
- ¿Cuántas unidades se comercializaron?
- ¿Cuál fue la venta de mayor valor?
- ¿Cuál es el ticket promedio?
- ¿Qué ciudad generó más ventas?
- ¿Cuánto se vendió en una fecha determinada?
Sobre los productos:
- ¿Cuáles son los productos con mayores ventas?
- ¿Cuántas unidades se vendieron por producto?
- ¿Cuál es el producto estrella de cada ciudad?
- ¿Qué combinación de productos puede ofrecerse como regalo?
- ¿Qué productos se pueden combinar sin superar un presupuesto?
Sobre los clientes:
- ¿Qué clientes realizaron compras recurrentes?
- ¿Cuál es el primer cliente que realizó una sola compra?
Sobre el comportamiento de las ventas:
- ¿Cuál fue el período de siete días con mayores ventas?
- ¿Cómo se comporta el motor al procesar diferentes cantidades de registros?
Estrategias de optimización
Durante el desarrollo se implementaron diferentes estrategias para mejorar el rendimiento:
- Uso de Set y Map para evitar búsquedas repetitivas y organizar frecuencias.
- Optimización de recorridos para reducir operaciones innecesarias.
- Técnica de ventana deslizante para calcular períodos de ventas sin repetir sumas.
- Técnica de dos punteros para encontrar combinaciones de productos.
- Comparación entre soluciones de fuerza bruta y soluciones optimizadas.
Las funciones de referencia de mayor complejidad se conservaron para comparar resultados y estudiar las mejoras algorítmicas.
Rendimiento
El reporte v1.0 fue probado con diferentes volúmenes de información:
Registros	Tiempo de ejecución
10.000	273,15 ms
100.000	819,70 msLas mediciones corresponden a pruebas realizadas mediante PowerShell con Measure-Command.

Para consultar el análisis completo de complejidad temporal y espacial, las proyecciones y las comparaciones entre versiones, revisar RENDIMIENTO.md.
Versión 1.0
Esta versión integra las funcionalidades desarrolladas durante los 12 MiniRetos y consolida el motor de análisis de ventas Café Origen.

El proyecto aplica conceptos de algoritmia, estructuras de datos, análisis de complejidad, optimización y control de versiones con Git.

Proyecto desarrollado con fines de aprendizaje de algoritmia y JavaScript.