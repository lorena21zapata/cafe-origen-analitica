const analitica = require("./analitica");
const {generarVentas} = require("./generador");
const {
    totalVendidoInstrumentado,
    ventaMayorInstrumentada,
    totalPorCiudadInstrumentada,
    primeraVentaInstrumentada,
    clientesRecurrentes,
    totalCiudadUnaPasada,
    totalCiudadCadena,
    clientesRecurrentesSet,
    comprasPorCliente,
} = require("./analitica");
const ventas = require("./datos.js")


const contadorTotal = { operaciones: 0 };
const contadorMayor = { operaciones: 0 };
const contadorPorCiudad = { operaciones: 0 };

totalVendidoInstrumentado(ventas, contadorTotal);
ventaMayorInstrumentada(ventas, contadorMayor);
totalPorCiudadInstrumentada(ventas, contadorPorCiudad);


console.table({
    totalVendido: contadorTotal.operaciones,
    ventaMayor: contadorMayor.operaciones,
    totalPorCiudad: contadorPorCiudad.operaciones,
});


const muestra = [100, 1000, 10000, 100000];

/*
for (const n of muestra) {
    const ventas = generarVentas(n); 
    const contadorTotal = { operaciones: 0 };
    const contadorMayor = { operaciones: 0 };
    const contadorPorCiudad = { operaciones: 0 };
    const contadorPrimera = { operaciones: 0 };

    totalVendidoInstrumentado(ventas, contadorTotal);
    ventaMayorInstrumentada(ventas, contadorMayor);
    totalPorCiudadInstrumentada(ventas, contadorPorCiudad);
    primeraVentaInstrumentada(ventas, contadorPrimera);
    console.table({
    ventas: n,
    totalVendido: contadorTotal.operaciones,
    ventaMayor: contadorMayor.operaciones,
    totalPorCiudad: contadorPorCiudad.operaciones,
    primeraVenta: contadorPrimera.operaciones,
});
} */


const arregloPrueba = generarVentas(16000);

/*
console.time("prueba-1000");
clientesRecurrentes(arregloPrueba);
console.timeEnd("prueba-1000");
*/


const cantidades = [1000, 2000, 4000, 8000, 16000];

for (const n of cantidades) {
    const ventasPrueba = generarVentas(n);

    console.time(`prueba-${n}`);
    clientesRecurrentes(ventasPrueba);
    console.timeEnd(`prueba-${n}`);
}

const pruebaCiudad = generarVentas(10000);

const resultadoCadena = totalCiudadCadena(pruebaCiudad, "Medellín");
const resultadoUnaPasada = totalCiudadUnaPasada(pruebaCiudad, "Medellín");

console.log("Cadena:", resultadoCadena);
console.log("Una pasada:", resultadoUnaPasada);

console.log(
    resultadoCadena === resultadoUnaPasada ? "OK" : "DIFERENTE"
);

console.log(clientesRecurrentesSet(ventas));


console.log(comprasPorCliente(ventas));

const ventasGeneradas = generarVentas(5000);

const original = clientesRecurrentes(ventasGeneradas);
const conSet = clientesRecurrentesSet(ventasGeneradas);
const conMap = comprasPorCliente(ventasGeneradas);

console.log ("Original:",original,"Con Set:", conSet, "Con Map:", conMap)
const ordenar = resultado => [...resultado].sort();

console.log("Set:", JSON.stringify(ordenar(original)) === JSON.stringify(ordenar(conSet)));
console.log("Map:", JSON.stringify(ordenar(original)) === JSON.stringify(ordenar(conMap)));


const cantidadesPlus = [1000, 10000, 100000];

/* for (const n of cantidadesPlus) {
    const ventasPrueba = generarVentas(n);

    console.time(`Original-${n}`);
    clientesRecurrentes(ventasPrueba);
    console.timeEnd(`Original-${n}`);

    console.time(`Set-${n}`);
    clientesRecurrentesSet(ventasPrueba);
    console.timeEnd(`Set-${n}`);

    console.time(`Map-${n}`);
    comprasPorCliente(ventasPrueba);
    console.timeEnd(`Map-${n}`);
} */

const ventas100k = generarVentas(100000);

console.time("Set-100000");
clientesRecurrentesSet(ventas100k);
console.timeEnd("Set-100000");

console.time("Map-100000");
comprasPorCliente(ventas100k);
console.timeEnd("Map-100000");