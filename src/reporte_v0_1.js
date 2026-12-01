
const { ventas: ventasBase } = require("./datos");
const { generarVentas } = require("./generador");

const {
    totalVendido,
    unidadesVendidas,
    totalPorCiudad,
    ventaMayor,
    ticketPromedio,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia
} = require("./analitica");

const argumento = process.argv[2];
let ventas;

if (argumento === undefined) {
    ventas = ventasBase;
} else {
    const cantidad = Number(argumento);

    if (!Number.isInteger(cantidad) || cantidad <= 0) {
        console.error("Indica una cantidad entera mayor que cero.");
        process.exit(1);
    }

    ventas = generarVentas(cantidad);
}

const pesos = valor => `$ ${Math.round(valor).toLocaleString("es-CO")}`;

console.log("\n==============================================");
console.log("       REPORTE CAFÉ ORIGEN v0.1");
console.log("==============================================");

console.log("\n1. RESUMEN GENERAL");
console.log("----------------------------------------------");
console.log(`Registros analizados: ${ventas.length}`);
console.log(`Unidades vendidas: ${unidadesVendidas(ventas)}`);
console.log(`Total vendido: ${pesos(totalVendido(ventas))}`);
console.log(`Ticket promedio: ${pesos(ticketPromedio(ventas))}`);

const mayor = ventaMayor(ventas);
console.log(`Venta de mayor valor: ${mayor ? `${mayor.producto} (${pesos(mayor.cantidad * mayor.precio)})` : "No hay ventas"}`);

console.log("\n2. VENTAS POR CIUDAD");
console.log("----------------------------------------------");

const ciudades = totalPorCiudad(ventas);

for (const [ciudad, total] of Object.entries(ciudades)) {
    console.log(`${ciudad.padEnd(20)} ${pesos(total)}`);
}

console.log("\n3. UNIDADES POR PRODUCTO");
console.log("----------------------------------------------");
console.log(unidadesPorProducto(ventas));

console.log("\n4. TOP 3 PRODUCTOS POR VALOR");
console.log("----------------------------------------------");
console.log(topProductosPorValor(ventas, 3));

console.log("\n5. COMPROBACIÓN DE VENTAS POR DÍA");
console.log("----------------------------------------------");

const fechas = [...new Set(ventas.map(venta => venta.fecha))].sort();
const fechasMuestra = fechas.length > 0
    ? [...new Set([fechas[0], fechas[fechas.length - 1]])]
    : [];

for (const fecha of fechasMuestra) {
    const resumen = ventasDelDia(ventas, fecha);
    console.log(`${fecha}: ${resumen.cantidad} unidades | ${pesos(resumen.valor)}`);
}

console.log("\n==============================================");
console.log("             FIN DEL REPORTE");
console.log("==============================================");
