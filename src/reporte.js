
const { ventas: ventasBase, ventasDiarias } = require("./datos");
const { generarVentas } = require("./generador");
const { catalogo } = require("./catalogo");

const {
    totalVendido,
    unidadesVendidas,
    totalPorCiudad,
    ventaMayor,
    ticketPromedio,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia,
    comprasPorCliente,
    productoEstrellaPorCiudad,
    comboRegaloOptimizado,
    primerClienteUnico,
    mejorSemana
} = require("./analitica");

// 1. Seleccionar los datos
const argumento = process.argv[2];
let ventas;
let esGenerado = false;

if (argumento === undefined) {
    ventas = ventasBase;
} else {
    const cantidad = Number(argumento);

    if (!Number.isInteger(cantidad) || cantidad <= 0) {
        console.error("Error: debes indicar una cantidad entera mayor que cero.");
        process.exit(1);
    }

    ventas = generarVentas(cantidad);
    esGenerado = true;
}

// 2. Funciones auxiliares
const pesos = valor => `$ ${Math.round(valor).toLocaleString("es-CO")}`;

function obtenerVentasDiarias(ventas) {
    const acumulado = new Map();

    for (const venta of ventas) {
        acumulado.set(
            venta.fecha,
            (acumulado.get(venta.fecha) || 0) +
            venta.cantidad * venta.precio
        );
    }

    const fechas = [...acumulado.keys()].sort();

    if (fechas.length === 0) return [];

    const inicio = new Date(`${fechas[0]}T00:00:00Z`);
    const fin = new Date(`${fechas[fechas.length - 1]}T00:00:00Z`);
    const dias = [];

    for (
        let fecha = new Date(inicio);
        fecha <= fin;
        fecha.setUTCDate(fecha.getUTCDate() + 1)
    ) {
        const clave = fecha.toISOString().slice(0, 10);
        dias.push(acumulado.get(clave) || 0);
    }

    return dias;
}

// 3. Preparar datos para la mejor semana
const diasAnalizados = esGenerado
    ? obtenerVentasDiarias(ventas)
    : ventasDiarias;

const escalaSemana = esGenerado ? 1 : 1000;

// 4. Encabezado
console.log("\n==============================================");
console.log("              CAFÉ ORIGEN v1.0");
console.log("           MOTOR DE ANALÍTICA");
console.log("==============================================");
console.log(`Origen de datos: ${esGenerado ? "Ventas generadas" : "Datos originales"}`);
console.log(`Registros analizados: ${ventas.length}`);

// 5. Resumen general
console.log("\n1. RESUMEN GENERAL");
console.log("----------------------------------------------");
console.log(`Unidades vendidas: ${unidadesVendidas(ventas)}`);
console.log(`Total vendido: ${pesos(totalVendido(ventas))}`);
console.log(`Ticket promedio: ${pesos(ticketPromedio(ventas))}`);

const mayor = ventaMayor(ventas);

console.log(
    `Venta de mayor valor: ${
        mayor
            ? `${mayor.producto} (${pesos(mayor.cantidad * mayor.precio)})`
            : "No hay ventas"
    }`
);

// 6. Ventas por ciudad
console.log("\n2. VENTAS POR CIUDAD");
console.log("----------------------------------------------");

const ciudades = totalPorCiudad(ventas);

for (const [ciudad, total] of Object.entries(ciudades)) {
    console.log(`${ciudad.padEnd(20)} ${pesos(total)}`);
}

// 7. Productos
console.log("\n3. UNIDADES POR PRODUCTO");
console.log("----------------------------------------------");

const unidadesProducto = unidadesPorProducto(ventas);

for (const [producto, cantidad] of Object.entries(unidadesProducto)) {
    console.log(`${producto.padEnd(30)} ${cantidad}`);
}

console.log("\nTOP 3 PRODUCTOS POR VALOR");
console.log("----------------------------------------------");

for (const [producto, total] of topProductosPorValor(ventas, 3)) {
    console.log(`${producto.padEnd(30)} ${pesos(total)}`);
}

// 8. Clientes recurrentes
console.log("\n4. CLIENTES RECURRENTES");
console.log("----------------------------------------------");

const recurrentes = comprasPorCliente(ventas);

console.log(
    recurrentes.length > 0
        ? recurrentes.join(", ")
        : "No hay clientes recurrentes"
);

// 9. Producto estrella por ciudad
console.log("\n5. PRODUCTO ESTRELLA POR CIUDAD");
console.log("----------------------------------------------");

const estrellas = productoEstrellaPorCiudad(ventas);

for (const [ciudad, resultado] of Object.entries(estrellas)) {
    console.log(
        `${ciudad}: ${resultado.producto} (${resultado.apariciones} apariciones)`
    );
}

// 10. Combo de regalo
console.log("\n6. COMBO DE REGALO SUGERIDO");
console.log("----------------------------------------------");

const combo = comboRegaloOptimizado(catalogo, 87000);

if (combo) {
    console.log(`${combo[0].producto} + ${combo[1].producto}`);
    console.log(`Total: ${pesos(combo[0].precio + combo[1].precio)}`);
} else {
    console.log("No se encontró una combinación");
}

// 11. Cliente para cupón
console.log("\n7. CLIENTE PARA CUPÓN");
console.log("----------------------------------------------");

const clienteUnico = primerClienteUnico(ventas);

console.log(clienteUnico ?? "No hay clientes con una sola compra");

// 12. Mejor semana
console.log("\n8. MEJOR SEMANA");
console.log("----------------------------------------------");

const semana = mejorSemana(diasAnalizados, 7);

if (semana) {
    console.log(`Día de inicio: ${semana.diaInicio}`);
    console.log(`Total de ventas: ${pesos(semana.total * escalaSemana)}`);
} else {
    console.log("No hay suficientes días para calcular una semana");
}

// 13. Consulta de ventas por día
console.log("\n9. CONSULTA DE VENTAS POR DÍA");
console.log("----------------------------------------------");

const fechasDisponibles = [...new Set(ventas.map(venta => venta.fecha))].sort();
const fechasMuestra = fechasDisponibles.length > 0
    ? [...new Set([fechasDisponibles[0], fechasDisponibles[fechasDisponibles.length - 1]])]
    : [];

for (const fecha of fechasMuestra) {
    const resumen = ventasDelDia(ventas, fecha);

    console.log(
        `${fecha}: ${resumen.cantidad} unidades | ${pesos(resumen.valor)}`
    );
}

// 14. Cierre
console.log("\n==============================================");
console.log("             FIN DEL REPORTE");
console.log("==============================================");
