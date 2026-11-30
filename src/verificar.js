const ventas = require("./datos");
const analitica = require("./analitica");
const {
  clientesRecurrentes,
  clientesRecurrentesSet,
} = require("./analitica");

function comparar (nombreIndicador, resulCiclo, resulMetodo){
  const sonIguales = JSON.stringify (resulCiclo) === JSON.stringify (resulMetodo);
  const veredicto = sonIguales ? "OK" : "DIFERENTE";
  console.log(`${nombreIndicador}: ${veredicto}`)
}


comparar(
  "Total vendido",
  analitica.totalVendido(ventas),
  analitica.totalVendidoM(ventas)
)

comparar(
  "Unidades Vendidas",
  analitica.unidadesVendidas(ventas),
  analitica.unidadesVendidasM(ventas)
)

comparar(
  "Ventas por ciudad",
  analitica.ventasPorCiudad(ventas, "Medellín"),
  analitica.ventasPorCiudadM(ventas,  "Medellín")
)


const original = clientesRecurrentes(ventas);
const conSet = clientesRecurrentesSet(ventas);

console.log("Original:", original);
console.log("Con Set:", conSet);
console.log("¿Coinciden?", JSON.stringify([...original].sort()) === JSON.stringify([...conSet].sort()));