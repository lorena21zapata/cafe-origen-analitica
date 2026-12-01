Informe de rendimiento — Café Origen v0.2

Complejidad de las funciones

Funciones de complejidad temporal constante — O(1)
- valorVenta(venta): calcula el valor de una venta multiplicando la cantidad por el precio. Realiza una operación independiente del tamaño de los datos, por lo que su complejidad temporal es O(1) y su complejidad espacial es O(1).
Funciones de complejidad temporal lineal — O(n)
- totalVendido(ventas): recorre el arreglo de ventas para sumar el valor de cada registro. Su complejidad temporal es O(n), porque procesa cada venta una vez. Su complejidad espacial es O(1), porque utiliza un acumulador sin crear estructuras adicionales que crezcan con los datos.

- unidadesVendidas(ventas): recorre las ventas y acumula las unidades vendidas. Su complejidad temporal es O(n) y su complejidad espacial es O(1).

- ventaMayor(ventas): recorre el arreglo para encontrar la venta de mayor valor. Su complejidad temporal es O(n), porque debe revisar todos los registros, y su complejidad espacial es O(1), porque conserva únicamente una referencia a la venta mayor.

- ticketPromedio(ventas): recorre las ventas para calcular el promedio de los valores. Su complejidad temporal es O(n) y su complejidad espacial es O(1), porque utiliza acumuladores y no necesita crear arreglos adicionales.

- ventasPorCiudad(ventas, ciudad): recorre las ventas para calcular el total correspondiente a una ciudad específica. Su complejidad temporal es O(n) y su complejidad espacial es O(1), porque utiliza un acumulador.

- totalPorCiudad(ventas): agrupa los valores de las ventas según la ciudad. Su complejidad temporal es O(n), porque debe recorrer todos los registros. Su complejidad espacial es O(n) en el caso general, porque almacena los resultados agrupados en un objeto.

- unidadesPorProducto(ventas): agrupa las unidades vendidas por producto. Su complejidad temporal es O(n), porque procesa cada venta, y su complejidad espacial es O(n) en el caso general, debido al almacenamiento de los productos y sus cantidades.

- topProductosPorValor(ventas): calcula el valor generado por cada producto, organiza los resultados y obtiene los productos con mayores ventas. Su complejidad temporal es O(n + p log p), donde p representa la cantidad de productos diferentes, debido al recorrido de las ventas y la posterior ordenación. Su complejidad espacial es O(p), por las estructuras utilizadas para agrupar y almacenar los resultados.

- ventasDelDia(ventas, fecha): recorre las ventas para identificar las que corresponden a una fecha determinada y calcular su resumen. Su complejidad temporal es O(n) y su complejidad espacial es O(1), porque utiliza acumuladores.

- totalCiudadCadena(ventas, ciudad): calcula el total de ventas de una ciudad utilizando métodos como map(), filter(), reduce() y otros. Su complejidad temporal es O(n), porque realiza varios recorridos sobre los datos. Su complejidad espacial es O(n), porque crea arreglos intermedios durante el procesamiento.

- totalCiudadUnaPasada(ventas, ciudad): realiza el mismo cálculo utilizando un único ciclo for...of. Su complejidad temporal es O(n), porque recorre las ventas una sola vez, y su complejidad espacial es O(1), porque no crea arreglos intermedios y utiliza únicamente un acumulador.
Función de mayor complejidad temporal — O(n²)
- clientesRecurrentes(ventas): identifica los clientes que aparecen en más de una venta. Su complejidad temporal es O(n²), debido a los ciclos anidados que comparan los registros entre sí. Además, utiliza includes() para comprobar si un cliente ya fue agregado, lo que implica búsquedas adicionales dentro del arreglo de clientes recurrentes. Su complejidad espacial es O(n), porque almacena los identificadores de los clientes encontrados.

Funciones optimizadas para identificar clientes recurrentes — O(n)

- `clientesRecurrentesSet(ventas)`: identifica los clientes que aparecen en más de una venta utilizando las estructuras Set. Su complejidad temporal es O(n), porque recorre las ventas una sola vez y realiza búsquedas e inserciones con costo promedio O(1). Su complejidad espacial es O(n), porque almacena los clientes visitados y los recurrentes.

- `comprasPorCliente(ventas)`: cuenta cuántas compras realiza cada cliente utilizando un Map y posteriormente identifica aquellos que aparecen más de una vez. Su complejidad temporal es O(n), porque realiza dos recorridos sobre estructuras cuyo tamaño depende del número de clientes. Su complejidad espacial es O(n), porque almacena las frecuencias de compra.

Funciones para encontrar combinaciones de productos

- `comboRegalo(catalogo, valor)`: busca dos productos cuyos precios sumen exactamente el valor indicado mediante dos ciclos anidados. Su complejidad temporal es O(n²), porque compara los posibles pares de productos. Su complejidad espacial es O(1), porque no crea estructuras adicionales que crezcan con el catálogo.

- `comboRegaloOptimizado(catalogo, valor)`: encuentra dos productos que sumen el valor indicado utilizando un Map para almacenar los precios ya recorridos y buscar el complemento necesario. Su complejidad temporal es O(n), porque recorre el catálogo una sola vez y realiza búsquedas con costo promedio O(1). Su complejidad espacial es O(n), porque almacena los productos visitados.

Funciones de análisis por ciudad y clientes únicos — O(n)

- `productoEstrellaPorCiudad(ventas)`: identifica el producto con mayor número de apariciones en cada ciudad utilizando estructuras Map para agrupar y contar los productos. Su complejidad temporal es O(n), porque procesa las ventas y posteriormente recorre los productos agrupados. Su complejidad espacial es O(n), porque almacena las ciudades y sus frecuencias de productos.

- `primerClienteUnico(ventas)`: identifica el primer cliente que aparece exactamente una vez en el historial de ventas. Utiliza un Map para contar las apariciones y después recorre nuevamente las ventas para encontrar el primer cliente único. Su complejidad temporal es O(n) y su complejidad espacial es O(n), debido al almacenamiento de las frecuencias de los clientes.

Funciones de análisis de períodos — O(n × k) y O(n)

- `mejorSemanaBruta(dias, k)`: calcula la suma de cada bloque de k días desde cero para encontrar el período con mayores ventas. Su complejidad temporal es O(n × k), porque vuelve a sumar cada bloque. Su complejidad espacial es O(1), porque utiliza únicamente acumuladores.

- `mejorSemana(dias, k)`: encuentra el período de k días con mayores ventas utilizando la técnica de ventana deslizante. Calcula la primera suma y después actualiza el resultado agregando el nuevo día y restando el día que sale de la ventana. Su complejidad temporal es O(n), porque recorre los días una sola vez, y su complejidad espacial es O(1), porque utiliza variables de control y acumuladores.

Función de búsqueda de pares con dos punteros

- `parMasCercano(catalogo, presupuesto)`: busca el par de productos cuyo precio combinado se acerque lo máximo posible al presupuesto sin superarlo. Primero ordena una copia del catálogo por precio y después utiliza dos punteros para encontrar la combinación. Su complejidad temporal es O(n log n), debido a la ordenación, y su complejidad espacial es O(n), porque crea una copia del catálogo ordenada.
Proyección
Clientes recurrentes: 
Teniendo en cuenta que el resultado fue 2.679 segundos
T(1.000.000) = 2.679 × (1.000.000 / 16.000)²
sería  10.464,84 segundos, aproximadamente 2 horas y 54 minutos.

Las funciones con complejidad temporal O(n) aumentan su trabajo proporcionalmente al número de ventas. Por ejemplo, al pasar de 10.000 a 1.000.000 de registros, el número de elementos procesados aumenta 100 veces.

Riesgos 
Las funciones se clasifican de mayor a menor riesgo teniendo en cuenta su complejidad temporal, el crecimiento del volumen de datos y el uso de memoria.

1. `clientesRecurrentes(ventas)` — Riesgo muy alto (O(n²)): utiliza ciclos anidados para comparar las ventas entre sí. Esto provoca que el número de comparaciones aumente considerablemente cuando crece el arreglo. Además, utiliza `includes()` para buscar clientes que ya fueron registrados, lo que añade trabajo de búsqueda.

2. `totalCiudadCadena(ventas, ciudad)` — Riesgo medio (O(n), O(n) espacio): realiza varios recorridos mediante métodos encadenados y crea arreglos intermedios. Aunque su crecimiento temporal es lineal, utiliza más memoria que una solución de una sola pasada.

3. `totalPorCiudad(ventas)` y `unidadesPorProducto(ventas)` — Riesgo medio-bajo (O(n)): necesitan recorrer las ventas y almacenar resultados agrupados. El consumo de memoria depende de la cantidad de ciudades y productos diferentes.

4. `topProductosPorValor(ventas)` — Riesgo medio-bajo (O(n + p log p)): además de agrupar los productos, debe ordenarlos para identificar los de mayor valor. El costo de ordenación aumenta con la cantidad de productos diferentes.

5. Funciones lineales de recorrido — Riesgo bajo (O(n)): funciones como `totalVendido`, `unidadesVendidas`, `ventaMayor`, `ticketPromedio`, `ventasPorCiudad` y `ventasDelDia` recorren los registros una sola vez y utilizan memoria adicional constante.

6. `valorVenta(venta)` — Riesgo muy bajo (O(1)): realiza una operación aritmética independiente de la cantidad de ventas.

Criterio de clasificación

El mayor riesgo corresponde a las funciones que realizan operaciones repetidas o cuyo tiempo de ejecución crece más rápido que el volumen de datos. Por esta razón, `clientesRecurrentes()` es la principal candidata a optimización. Las funciones lineales y constantes presentan un comportamiento más predecible.

Plan de optimización
La función `clientesRecurrentes(ventas)` es la que presenta el mayor riesgo de rendimiento debido a su complejidad temporal O(n²).

La implementación actual utiliza ciclos anidados para comparar cada venta con las demás. Esto provoca que se repitan muchas comparaciones entre registros.

Además, utiliza `includes()` para verificar si un cliente ya fue agregado al arreglo de resultados. Esta búsqueda también requiere recorrer elementos almacenados previamente.
Se propone utilizar un `Set` o un `Map` para almacenar y consultar los identificadores de los clientes sin tener que comparar repetidamente todos los registros.

Una posible estrategia sería:

1. Recorrer el arreglo de ventas una sola vez.
2. Guardar en un `Set` los clientes que aparecen por primera vez.
3. Cuando un cliente vuelva a aparecer, identificarlo como recurrente.
4. Almacenar los clientes recurrentes en otra estructura para evitar duplicados.
5. Devolver el conjunto de clientes recurrentes como resultado.

Comparación de rendimiento: v0.1 vs. v1.0

Se midió el tiempo total de ejecución de ambas versiones utilizando datos generados con 10.000 y 100.000 registros. Las mediciones se realizaron con PowerShell mediante `Measure-Command`.

| Cantidad de ventas | v0.1 | v1.0 |
|---:|---:|---:|
| 10.000 | 304,60 ms | 273,15 ms |
| 100.000 | 563,11 ms | 819,70 ms |

Análisis

Con 10.000 registros, la versión 1.0 presentó un tiempo de ejecución menor que la versión 0.1. Con 100.000 registros, la versión 1.0 tardó más.

Esta diferencia se explica, en parte, porque la versión 1.0 incorpora nuevas funcionalidades y realiza más operaciones de análisis. Por lo tanto, los tiempos representan reportes con alcances funcionales distintos y no una comparación aislada de los algoritmos.

La versión 1.0 procesó 100.000 ventas en aproximadamente 0,82 segundos, cumpliendo el requisito de ejecución inferior a cinco segundos.
Conclusión: Café Origen v1.0 amplía las capacidades analíticas del sistema y mantiene un tiempo de ejecución inferior al límite establecido para el volumen de prueba de 100.000 registros.