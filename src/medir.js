const analitica = require("./analitica");
const {generarVentas} = require("./generador");
const {catalogo} = require("./catalogo.js");
const { ventas, ventasDiarias } = require("./datos.js");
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
    comboRegalo,
    comboRegaloOptimizado,
    productoEstrellaPorCiudad,
    primerClienteUnico,
    mejorSemanaBruta,
    mejorSemana,
    parMasCercano,
} = require("./analitica");


/*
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
/*

const arregloPrueba = generarVentas(16000);


console.time("prueba-1000");
clientesRecurrentes(arregloPrueba);
console.timeEnd("prueba-1000");
*/
/*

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
*/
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
/*
const ventas100k = generarVentas(100000);

console.time("Set-100000");
clientesRecurrentesSet(ventas100k);
console.timeEnd("Set-100000");

console.time("Map-100000");
comprasPorCliente(ventas100k);
console.timeEnd("Map-100000");
*/
console.log("Prueba de comboRegalo:");

console.log("Presupuesto 87000:", comboRegalo(catalogo, 87000));
console.log("Presupuesto 61000:", comboRegalo(catalogo, 61000));
console.log("Presupuesto 50000:", comboRegalo(catalogo, 50000));


console.log(comboRegaloOptimizado(catalogo, 87000));
console.log(comboRegaloOptimizado(catalogo, 61000));
console.log(comboRegaloOptimizado(catalogo, 50000));

console.log("PRODUCTO ESTRELLA POR CIUDAD");
console.log(productoEstrellaPorCiudad(ventas));

console.log(productoEstrellaPorCiudad([]));

console.log("PRIMER CLIENTE ÚNICO");
console.log(primerClienteUnico(ventas));
console.log(primerClienteUnico([]));

console.log("MEJOR SEMANA - FUERZA BRUTA");
console.log(mejorSemanaBruta(ventasDiarias, 7));

console.log("MEJOR SEMANA - VENTANA DESLIZANTE");
console.log(mejorSemana(ventasDiarias, 7));

console.log("CASO BORDE");
console.log(mejorSemana(ventasDiarias, 31));

const diasGenerados = Array.from(
    { length: 100000 },
    () => Math.floor(Math.random() * 1000) + 1
);

console.time("Fuerza bruta - 100000");

const resultadoBruto = mejorSemanaBruta(diasGenerados, 7);

console.timeEnd("Fuerza bruta - 100000");

console.time("Ventana deslizante - 100000");

const resultadoOptimizado = mejorSemana(diasGenerados, 7);

console.timeEnd("Ventana deslizante - 100000");

console.log("Resultado fuerza bruta:", resultadoBruto);
console.log("Resultado optimizado:", resultadoOptimizado);

console.log(
    "¿Los resultados coinciden?",
    JSON.stringify(resultadoBruto) === JSON.stringify(resultadoOptimizado)
);

console.log("\n--- PAR MÁS CERCANO ---");

console.log("Presupuesto 100.000:");
console.log(parMasCercano(catalogo, 100000));

console.log("Presupuesto 140.000:");
console.log(parMasCercano(catalogo, 140000));

console.log("Presupuesto 40.000:");
console.log(parMasCercano(catalogo, 40000));