MiniReto 1 
Registro 1 Diccionario de datos
En el primer minireto del día 1 del trayecto 2, se pide que registre un diccionario de datos
Propiedad	Tipo de dato	Significado
id	Number	Identificador de la venta
fecha	String	Fecha en que se realizó la venta
cliente	String	Nombre del cliente
producto	String	Producto vendido
ciudad	String	Ciudad donde se realizó la venta
cantidad	Number	Unidades vendidas
precio   number  el valor del poducto 


Registro 2 Casos borde detectados
En la revisión de los datos, vi dos errores:
1. Los nombres de las ciudades tienen inconsistencias en la escritura, hay tildes o falta de tildes, luego hay mayúsculas 
y minúsculas.
2. En la venta 8, se registra como venta pero la cantidad es 0 
Nota: En la parte de clientes no vi ningún error en los datos 
3. cliente es un código, no un nombre.

Registro 3 Plan de los indicadores
 Pseudocódigo de los indicadores

valorVenta(venta)

RECIBIR una venta
CALCULAR cantidad * precio
DEVOLVER el resultado

totalVendido(ventas)

INICIAR total en 0
PARA CADA venta EN ventas
    total = total + valorVenta(venta)
FIN PARA
DEVOLVER total

unidadesVendidas(ventas)

INICIAR unidades en 0
PARA CADA venta EN ventas
    unidades = unidades + venta.cantidad
FIN PARA
DEVOLVER unidades

ventaMayor(ventas)

INICIAR mayor en null
PARA CADA venta EN ventas
    SI mayor es null O valorVenta(venta) > valorVenta(mayor)
        mayor = venta
    FIN SI
FIN PARA
DEVOLVER mayor

ticketPromedio(ventas)

INICIAR total en 0
INICIAR contadorValidas en 0
PARA CADA venta EN ventas
    SI venta.cantidad > 0
        total = total + valorVenta(venta)
        contadorValidas = contadorValidas + 1
    FIN SI
FIN PARA
SI contadorValidas es 0
    DEVOLVER 0
SI NO
    DEVOLVER total / contadorValidas
FIN SI

ventasPorCiudad(ventas, ciudad)

NORMALIZAR la ciudad buscada con trim y toLowerCase
INICIAR total en 0
PARA CADA venta EN ventas
    NORMALIZAR venta.ciudad con trim y toLowerCase
    SI la ciudad normalizada coincide con la buscada
        total = total + valorVenta(venta)
    FIN SI
FIN PARA
DEVOLVER total

Resultado esperado/observado

Total vendido

$985.000

Unidades vendidas

21

Venta de mayor valor

Registro id: 10, 4 unidades de Origen Huila 500 g, $168.000

Ticket promedio

$89.545,45 aproximadamente (11 ventas válidas)

Ventas de Medellín, incluyendo medellín

$356.000

El ticket promedio utiliza 11 ventas válidas porque el registro id: 8 tiene cantidad cero. El total vendido permanece en $985.000 porque esa fila aporta $0.

Traza manual 1
Registro Cálculo Valor de la venta Total acumulado
1     2*42000     84000    84000
2     1*26000     26000    110000
3     1*95000     95000    205000
4     1*42000     42000    247000
5     3*45000     135000   382000

Al terminar los 12 registros, el total es $985.000.

Traza manual 2
Registro Valorcalculador      Mayor anterior           Decisión                              Mayor actual
1        84000                null                     Se inicializa con la primera venta.   84000
2        26000                84000                    No supera el mayor.                   84000
3        95000                84000                    Se reemplaza el mayor.                95000
7        120000               135000                   (registro 5)No lo supera.             135000
10       168000               90000                    (registro 9)Se reemplaza el mayor.    168000
12       78000                168000                    No lo supera.                        168000
Resultado: el registro id: 10 es la venta de mayor valor, con $168.000.

Comportamiento definido para arreglos vacíos
Función                          Resultado esperado con []        Justificación
totalVendido([])                 0                                No hay valores que sumar.
unidadesVendidas([])             0                                No hay unidades que contar.
ventaMayor([])                   null                             No existe un registro máximo.
ticketPromedio([])               0                                No hay ventas válidas; se evita dividir entre cero.
ventasPorCiudad([], "Medellín")  0                                No hay ventas que coincidan.
valorVenta                       No aplica sin un objeto de venta La función necesita recibir un registro válido.
Pruebas ejecutadas y resultados

Se ejecutó node analitica.js con los datos completos. La consola mostró:

totalVendido: 985000.

unidadesVendidas: 21.

ventaMayor: registro id: 10.

ticketPromedio: 89545.45454545454.

ventasPorCiudad(ventas, "MEDELLÍN"): 356000.

MiniReto 3
totalVendidoM(ventas), implementada con reduce().

unidadesVendidasM(ventas), implementada con reduce().

ventasPorCiudadM(ventas), que agrupa el valor vendido por ciudad normalizada en un objeto.

unidadesPorProducto(ventas), que acumula unidades por producto.

topProductosPorValor(ventas, k), que acumula el valor por producto, convierte el objeto con Object.entries(), ordena de mayor a menor y devuelve los primeros k resultados con slice().

Registro de depuración 1 — Reporte falla en ventas por ciudad

Síntoma: node reporte.js produce TypeError: Cannot read properties of undefined (reading 'trim').

Entrada que lo produce: la llamada ventasPorCiudad(ventas) en reporte.js.

Hipótesis: la función ventasPorCiudad espera dos argumentos (ventas y ciudad), pero el reporte le entrega solamente uno.

Prueba realizada: ejecutar node reporte.js con los archivos recibidos.

Causa confirmada: dentro de ventasPorCiudad, la variable ciudad queda como undefined y se intenta ejecutar ciudad.trim().

Corrección propuesta: si el reporte necesita todas las ciudades, debe llamar a una función de agrupación como ventasPorCiudadM(ventas) o totalPorCiudad(ventas), después de unificar el nombre y exportar correctamente esa función. Si necesita una ciudad específica, debe pasar el segundo argumento.


Mini Reto 5
si n se multiplica por 10, ¿cuánto se multiplica el número de operaciones de cada función?
R/= Se aumenta 10 veces las operaciones, a excepción de mayorventa y totalporciudad que tiene operaciones adicionales por el tema de las comparaciones. 

La complejidad O(n) representa un crecimiento proporcional al número de elementos que recibe una función. A medida que aumenta la cantidad de datos que debe recorrer, aumenta también el número de operaciones.

Por otro lado, O(1) representa una complejidad constante: la cantidad de operaciones no depende del tamaño del arreglo. En el caso de `primeraVenta`, se accede directamente al primer elemento mediante `ventas[0]`, sin recorrer los demás registros.

Comparación de predicciones y resultados

Se esperaba que, al multiplicar por 10 la cantidad de ventas, las operaciones de las funciones con complejidad O(n) también aumentaran aproximadamente 10 veces. Para la función O(1), se esperaba que el número de operaciones permaneciera constante.

Las mediciones confirmaron la predicción:

totalVendidoInstrumentado: pasó de 100 a 1.000 operaciones al pasar de 100 a 1.000 ventas.

ventaMayorInstrumentado: pasó de 299 a 2.999 operaciones.

totalPorCiudadInstrumentado: pasó de 200 a 2.000 operaciones.

primeraVentaInstrumentada: permaneció en 2 operaciones.

Las tres primeras funciones presentan complejidad temporal O(n), porque su trabajo crece proporcionalmente al tamaño del arreglo. primeraVentaInstrumentada presenta complejidad O(1), porque su número de operaciones permanece constante.

Minireto 6 
Traza manual 
const ventasPrueba = [
    { cliente: "C01" },
    { cliente: "C02" },
    { cliente: "C01" },
    { cliente: "C03" },
    { cliente: "C02" }
];
1. i = 0  j= 1 = "C01" vs "C02" recurrentes []
2. i = 0  j=2 = "C01" vs "C01" recuerrentes ["C01",]
3. i = 0  j=3 = "C01" vs "C03" recuerrentes ["C01",]
4. i = 0  j=4 = "C01" vs "C02" recuerrentes ["C01",]
5. i = 1  j=2 = "C02" vs "C01" recuerrentes ["C01",]
6. i = 1  j=3 = "C02" vs "C03" recuerrentes ["C01",]
7. i = 1  j=4 = "C02" vs "C02" recuerrentes ["C01", "C02",]
8. i = 2  j=3 = "C01" vs "C03" recuerrentes ["C01", "C02",]
9. i = 2  j=4 = "C01" vs "C02" recuerrentes ["C01", "C02",]
10. i = 3 j=4 = "C03" vs "C02" recurrentes  ["C01", "C02"]

El algoritmo realizó las siguientes comparaciones:

Primera iteración (i = 0): 4 comparaciones.

Segunda iteración (i = 1): 3 comparaciones.

Tercera iteración (i = 2): 2 comparaciones.

Cuarta iteración (i = 3): 1 comparación.

Quinta iteración (i = 4): 0 comparaciones.

Total: 10 comparaciones.

El resultado obtenido fue ["C01", "C02"], ya que ambos clientes aparecen más de una vez.

Se observa que el número de comparaciones disminuye en cada iteración del ciclo externo. Para cinco ventas se realizan 4 + 3 + 2 + 1 = 10 comparaciones.


tabla de medición de tiempo 
prueba-1000: 14.126ms
prueba-2000: 34.388ms
prueba-4000: 168.035ms
prueba-8000: 541.483ms
prueba-16000: 2.679s

Los resultados muestran que el tiempo de ejecución aumenta a medida que se duplica la cantidad de ventas. Aunque el incremento no es exactamente igual en todas las pruebas, se observa una tendencia cercana al crecimiento cuadrático O(n²).

Esto se debe a que la función utiliza dos ciclos anidados para comparar los clientes de las ventas. Por tanto, cuando aumenta el volumen de datos, también aumenta considerablemente la cantidad de comparaciones que debe realizar el algoritmo.

Ventas	Tiempo estimado
100.000	104.65 segundos (1.74 min)
1.000.000	10.464.84 segundos (2.91 horas)

La función includes() realiza una búsqueda secuencial dentro del arreglo recurrentes. Esto significa que, además de las comparaciones realizadas por los ciclos anidados, se pueden efectuar búsquedas adicionales para comprobar si un cliente ya fue registrado.

En el peor caso, estas búsquedas recorren una parte importante del arreglo, aumentando el trabajo que debe realizar la función y empeorando su rendimiento.
El reporte funciona correctamente cuando se procesa una cantidad pequeña de ventas. Sin embargo, a medida que aumenta el volumen de información, el tiempo necesario para identificar a los clientes recurrentes también crece considerablemente.

Esto ocurre porque el sistema debe comparar los clientes de diferentes ventas y verificar repetidamente si ya fueron identificados. Por esta razón, procesar una cantidad mucho mayor de registros puede provocar demoras importantes en la generación de los reportes.

En consecuencia, si el negocio continúa aumentando sus ventas, será necesario optimizar este proceso para evitar que los tiempos de espera afecten la consulta y el análisis de la información.

Característica	Cadena	Una pasada
Recorridos	        4	1
Arreglos nuevos	    3	0
Tiempo	            O(n)	O(n)
Espacio	            O(n)	O(1)

La complejidad espacial de las funciones depende de las estructuras adicionales que crean durante su ejecución. Las funciones que utilizan únicamente variables acumuladoras, como `totalVendido`, `unidadesVendidas` y `ventasDelDia`, tienen complejidad espacial O(1). En cambio, las funciones que agrupan información mediante objetos o generan nuevos arreglos, como `totalPorCiudad`, `unidadesPorProducto` y `topProductosPorValor`, pueden requerir memoria proporcional a la cantidad de datos distintos, por lo que se clasifican como O(n) en el peor caso.

La función `totalCiudadUnaPasada` utiliza menos memoria que `totalCiudadCadena`, porque realiza el cálculo con un solo recorrido y no necesita crear arreglos intermedios.


MiniReto 9. Clientes recurrentes en tiempo lineal
 1. Entender el problema

- Entrada: el arreglo de objetos que contiene el historial de ventas de Café Origen.
- Dato relevante: la propiedad `cliente` de cada venta.
- Salida: un arreglo con los identificadores de los clientes que realizaron más de una compra.
- Restricciones: no deben aparecer clientes duplicados en el resultado y las funciones deben funcionar con arreglos vacíos o con un solo registro.
2. Ejemplos y casos borde

- Caso normal: si C01 aparece dos veces y C02 una vez, el resultado debe ser `["C01"]`.
- Caso con varios recurrentes: si C01 y C02 aparecen varias veces, ambos deben aparecer una sola vez en el resultado.
- Caso vacío: si no hay ventas, el resultado debe ser un arreglo vacío `[]`.
- Caso de una venta: si existe un único registro, no hay clientes recurrentes y el resultado debe ser `[]`.
- Caso sin clientes repetidos: si todos los clientes aparecen una sola vez, el resultado debe ser `[]`.

 3. Solución por fuerza bruta

La primera implementación utiliza dos ciclos anidados para comparar los clientes de las ventas entre sí. Cuando encuentra dos registros del mismo cliente, lo agrega al arreglo de recurrentes, siempre que no haya sido agregado previamente.

Esta solución tiene una complejidad temporal cuadrática O(n²), debido a las comparaciones entre registros. Además, utiliza `includes()` para buscar si el cliente ya está en el resultado, lo que genera búsquedas adicionales.

Su principal desventaja es que el número de operaciones crece considerablemente cuando aumenta la cantidad de ventas.

4. Idea de optimización

Se propone utilizar estructuras de datos como `Set` y `Map` para evitar comparar repetidamente las ventas entre sí.

- Con `Set` se puede registrar qué clientes ya aparecieron y cuáles son recurrentes.
- Con `Map` se puede almacenar cada cliente junto con la cantidad de compras realizadas.

De esta manera, se espera reducir la complejidad temporal de O(n²) a O(n), utilizando memoria adicional para almacenar la información de los clientes.

5. Implementación


- `clientesRecurrentesSet(ventas)`: identificará los clientes recurrentes utilizando dos conjuntos `Set`.
- `comprasPorCliente(ventas)`: utilizará un `Map` para contar cuántas compras realizó cada cliente y permitir identificar los recurrentes.

6. Pruebas y mediciones

Se compararán los resultados de las tres implementaciones:

- `clientesRecurrentes(ventas)`: versión original.
- `clientesRecurrentesSet(ventas)`: versión optimizada con `Set`.
- `comprasPorCliente(ventas)`: versión basada en `Map`.

Se verificarán los resultados con los datos originales y con 5.000 ventas generadas. Posteriormente, se medirán los tiempos de ejecución con 1.000, 10.000 y 100.000 ventas, para comparar el rendimiento de las implementaciones.

Resultados y análisis de rendimiento — MiniReto 9

Se implementaron dos alternativas para optimizar la identificación de clientes recurrentes: una utilizando `Set` y otra mediante `Map`.

Las tres implementaciones devolvieron los mismos clientes recurrentes tanto con los datos originales del Día 1 como con 5.000 ventas generadas.

Resultados de las mediciones:

| Ventas    | Original      | Set        | Map |
| 1.000     | 4.609 ms      | 0.197 ms   | 0.125 ms |
| 10.000    | 580.671 ms    | 2.08 ms    | 1.244 ms |
| 100.000   | No ejecutada  | 24.719 ms  | 11.885 ms |

Las versiones optimizadas cumplieron el requisito de procesar 100.000 ventas en menos de un segundo.

Intercambio entre tiempo y memoria:

La optimización reduce la complejidad temporal esperada de O(n²) a O(n), pero requiere memoria adicional O(n) para almacenar los clientes y sus frecuencias.

La versión con `Set` registra los clientes que ya aparecieron y evita duplicados. La versión con `Map` almacena el número de compras de cada cliente y permite identificar los recurrentes mediante sus contadores.

Conclusión: se reemplazó una solución que realizaba comparaciones repetitivas por dos alternativas más eficientes. Aunque ambas utilizan memoria adicional, el beneficio en tiempo de ejecución es considerable.

Funciones implementadas

comboRegalo(catalogo, valor): prueba las parejas posibles de productos mediante dos ciclos anidados.

comboRegaloOptimizado(catalogo, valor): utiliza un Map para almacenar los productos vistos y buscar el complemento necesario para alcanzar el presupuesto.

productoEstrellaPorCiudad(ventas): utiliza un Map principal por ciudad y un Map interno para contar las apariciones de cada producto.

primerClienteUnico(ventas): realiza dos recorridos y utiliza un Map para identificar al primer cliente que aparece una sola vez.

Verificaciones realizadas

Combos de regalo:

Presupuesto

Resultado

$87.000

Huila 500 g + Sierra 500 g

$61.000

Nariño 250 g + Taza de cerámica

$50.000

null

Las versiones original y optimizada devolvieron los mismos resultados.

Producto estrella por ciudad:

Ciudad

Producto

Apariciones

Medellín

Origen Huila 500 g

2

Bogotá

Origen Nariño 250 g

3

Cali

Prensa francesa

1

Pereira

Origen Huila 500 g

1

En caso de empate, se conserva el primer producto encontrado en el historial.

Primer cliente único:

Datos del Día 1: C04.

Arreglo vacío: null.

Complejidad

comboRegalo: O(n²) temporal.

comboRegaloOptimizado: O(n) temporal y O(n) espacial.

productoEstrellaPorCiudad: O(n) temporal y O(n) espacial.

primerClienteUnico: O(n) temporal y O(n) espacial.

Conclusión

Las estructuras Map permiten almacenar información asociada a claves y consultar frecuencias o complementos sin recorrer repetidamente todos los registros. Esto facilita resolver las consultas comerciales de manera más eficiente.


Funciones implementadas hasta el momento

mejorSemanaBruta(dias, k): calcula desde cero la suma de cada bloque consecutivo de k días.

mejorSemana(dias, k): calcula la primera ventana y actualiza su suma agregando el día que entra y restando el día que sale.

Datos de septiembre

Se utilizaron los 30 totales diarios proporcionados en el taller, con ventanas de siete días.

Resultados

Implementación

Total máximo

Día de inicio

Fuerza bruta

3.670

24

Ventana deslizante

3.670

24

Ambas funciones coincidieron. El caso de una ventana mayor que el número de días (k = 31) devolvió null.

Traza de las primeras ventanas

Ventana

Días

Total

1

1 al 7

3.230

2

2 al 8

3.210

3

3 al 9

3.090

En la segunda ventana se suma el día 8 y se resta el día 1. En la tercera se suma el día 9 y se resta el día 2.

Complejidad

mejorSemanaBruta: O(n × k) temporal.

mejorSemana: O(n) temporal y O(1) espacial.




La ventana deslizante evita recalcular la suma completa de cada bloque. En lugar de repetir operaciones, reutiliza el resultado anterior y actualiza únicamente los valores que cambian.

Se implementó la función parMasCercano(catalogo, presupuesto), utilizando la técnica de dos punteros.

Primero, se ordena una copia del catálogo de menor a mayor precio. Después, se utilizan dos índices: izquierda, que comienza en el primer producto, y derecha, que comienza en el último.

En cada iteración se suman los precios de los productos señalados por ambos punteros:

Si la suma supera el presupuesto, se mueve el puntero derecho hacia la izquierda para reducir el total.

Si la suma no supera el presupuesto, se guarda la combinación si es mejor que la anterior y se mueve el puntero izquierdo hacia la derecha para buscar una combinación de mayor valor.

El proceso termina cuando los punteros se encuentran.

La función devuelve los dos productos seleccionados y el total de la combinación. Si no existe una pareja válida, devuelve null.

Resultados de las pruebas:

Presupuesto

Productos encontrados

Total

$100.000

Filtros de papel x100 + Origen Huila 1 kg

$97.000

$140.000

Origen Sierra 500 g + Prensa francesa

$140.000

$40.000

No se encontró una combinación

null

Rastreo del algoritmo para un presupuesto de $100.000:

Los productos se ordenaron previamente por precio. El algoritmo comenzó con el puntero izquierdo en el producto más económico ($18.000) y el derecho en el más costoso ($120.000).

Paso

Precio izquierdo

Precio derecho

Suma

Acción

1

$18.000

$120.000

$138.000

Mover derecha

2

$18.000

$95.000

$113.000

Mover derecha

3

$18.000

$79.000

$97.000

Guardar combinación y mover izquierda

4

$26.000

$79.000

$105.000

Mover derecha

5

$26.000

$45.000

$71.000

Mover izquierda

6

$35.000

$45.000

$80.000

Mover izquierda

7

$42.000

$45.000

$87.000

Mover izquierda

La mejor combinación encontrada fue de $97.000, correspondiente a los filtros de papel y el café Origen Huila de 1 kg. El algoritmo no encontró una combinación de mayor valor que respetara el presupuesto.

Análisis de complejidad:

Ordenamiento del catálogo: O(n log n).

Recorrido con dos punteros: O(n).

Complejidad temporal total: O(n log n).

Complejidad espacial: O(n), debido a la copia del catálogo ordenado.

Conclusión:

La técnica de dos punteros permitió encontrar una combinación óptima sin necesidad de evaluar todas las parejas posibles. El ordenamiento inicial facilita el movimiento de los índices y reduce el costo de búsqueda frente a una solución de fuerza bruta.

4. Clasificación general de complejidad

| Función | Complejidad temporal | Complejidad espacial | Justificación |
|---|---|---|---|
| `mejorSemanaBruta(dias, k)` | O(n × k) | O(1) | Recalcula desde cero la suma de cada ventana de tamaño k. |
| `mejorSemana(dias, k)` | O(n) | O(1) | Recorre los días una vez y actualiza la suma mediante ventana deslizante. |
| `parMasCercano(catalogo, presupuesto)` | O(n log n) | O(n) | Ordena una copia del catálogo y después recorre los elementos con dos punteros. |

Conclusión del MiniReto 11:

Se implementaron dos técnicas de optimización: ventana deslizante y dos punteros.

La ventana deslizante redujo el trabajo repetitivo de la fuerza bruta, pasando de O(n × k) a O(n). En las pruebas con 100.000 días, ambas versiones produjeron el mismo resultado, pero la versión optimizada tuvo un menor tiempo de ejecución.

Por su parte, `parMasCercano()` utiliza dos punteros para encontrar una combinación de productos sin evaluar todas las parejas posibles. Aunque el recorrido es O(n), el ordenamiento inicial determina que su complejidad temporal total sea O(n log n).

Las pruebas confirmaron que las funciones cumplen los casos establecidos y manejan correctamente los casos borde.

---

Cierre general — MiniReto 12: Café Origen v1.0

Resumen de los 12 MiniRetos

| MiniReto | Trabajo realizado | Conceptos y estrategias |
|---|---|---|
| 1. Exploración de datos | Creación del repositorio, estructura inicial y representación de las ventas. | Arreglos de objetos, tipos de datos y casos borde. |
| 2. Indicadores manuales | Implementación de indicadores básicos mediante ciclos. | `for...of`, acumuladores, contadores y máximos. |
| 3. Métodos de arreglos | Reimplementación de funciones y agrupaciones. | `reduce()`, `map()`, `filter()`, `Object.entries()` y `sort()`. |
| 4. Reporte inicial | Integración de las funciones en un reporte por consola y corrección de errores. | CommonJS, módulos, formato de resultados y depuración. |
| 5. Medición de operaciones | Instrumentación de funciones para contar operaciones. | Contadores, análisis del crecimiento y complejidad Big O. |
| 6. Clientes recurrentes | Implementación de una primera solución mediante comparaciones entre ventas. | Ciclos anidados y fuerza bruta O(n²). |
| 7. Complejidad espacial | Comparación entre una solución con métodos encadenados y otra de una sola pasada. | Uso de memoria, arreglos intermedios y optimización espacial. |
| 8. Informe de rendimiento | Elaboración de proyecciones, clasificación de riesgos y plan de optimización. | Complejidad temporal y espacial, mediciones y escalabilidad. |
| 9. Clientes recurrentes optimizados | Implementación de alternativas con Set y Map. | Estructuras de datos, frecuencias y optimización de O(n²) a O(n). |
| 10. Análisis comercial | Implementación de combos de regalo, producto estrella por ciudad y primer cliente único. | Map, búsquedas por complemento y conteo de frecuencias. |
| 11. Análisis de períodos | Implementación de la mejor semana y búsqueda de pares de productos con dos punteros. | Ventana deslizante, ordenamiento y dos punteros. |
| 12. Integración del producto | Construcción del reporte final, ejecución con datos generados, documentación y comparación de rendimiento. | Integración de módulos, `process.argv`, medición de tiempos y control de versiones. |

Estrategias de resolución y optimización

Durante el desarrollo se aplicaron diferentes estrategias para mejorar las soluciones iniciales:

1. De fuerza bruta a estructuras de datos: se reemplazaron comparaciones repetitivas por estructuras `Set` y `Map`, reduciendo la complejidad temporal de la identificación de clientes recurrentes de O(n²) a O(n).

2. Reducción de recorridos y memoria: se compararon métodos encadenados con soluciones de una sola pasada, identificando el costo de los arreglos intermedios.

3. Reutilización de resultados: se aplicó la ventana deslizante para evitar calcular desde cero la suma de cada período de siete días.

4. Búsqueda eficiente de combinaciones: se utilizaron Map y dos punteros para encontrar pares de productos sin evaluar todas las combinaciones posibles.

5. Medición y validación:se compararon resultados, operaciones y tiempos de ejecución para comprobar que las versiones optimizadas conservaran la funcionalidad.

Resultado final: Café Origen v1.0

Se integraron las funciones de análisis en `src/reporte.js`, permitiendo ejecutar el sistema con los datos originales o generar diferentes cantidades de ventas mediante argumentos de consola.

Se realizaron pruebas con 10.000 y 100.000 registros:

| Versión | 10.000 ventas | 100.000 ventas |
|---|---:|---:|
| v0.1 | 304,60 ms | 563,11 ms |
| v1.0 | 273,15 ms | 819,70 ms |

La versión final procesó 100.000 ventas en aproximadamente 0,82 segundos, por debajo del límite de cinco segundos establecido en el taller.

Reflexión final

El desarrollo de Café Origen permitió comprender que resolver un problema mediante código no consiste únicamente en obtener un resultado correcto. También es necesario analizar los datos, identificar casos borde, evaluar el costo de las operaciones y considerar cómo se comportará una solución cuando aumente el volumen de información.

A lo largo de los 12 MiniRetos se pasó de implementar funciones básicas con ciclos y acumuladores a utilizar estructuras de datos y técnicas de optimización que permiten resolver consultas más complejas.

La comparación entre las versiones mostró que una versión con más funcionalidades puede requerir más tiempo de ejecución, por lo que las mediciones deben interpretarse teniendo en cuenta el trabajo que realiza cada reporte.

Con la integración de las funciones, las pruebas y la documentación, se consolida Café Origen v1.0 como un motor de análisis de ventas desarrollado con JavaScript y Node.js.

---