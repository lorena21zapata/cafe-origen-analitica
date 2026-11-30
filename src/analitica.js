const { ventas, ventasDiarias } = require("./datos.js");
const {catalogo} = require("./catalogo");
const valorVenta = (venta) => venta.cantidad * venta.precio; 



const totalVendido = (ventas) => {
    let totalVentas = 0;
    for (const venta of ventas ) {
        totalVentas = totalVentas + valorVenta(venta);
    }

    return totalVentas;
    }
   
const unidadesVendidas = (ventas) => {
    let unidadesTotales = 0
    for (const venta of ventas) {
        unidadesTotales = unidadesTotales + venta.cantidad; 
    }
    return unidadesTotales;
    }

const ventaMayor = (ventas) => {
    let mayor = null;
     for (const venta of ventas) {
        if (mayor === null || valorVenta(venta) > valorVenta(mayor)) {
            mayor = venta;
        }
    }

    return mayor;
};


const ticketPromedio = (ventas) => {
    let total = 0;
    let validas = 0; 
    for (const venta of ventas) {
        if (venta.cantidad > 0) {
        total = total + valorVenta(venta);
        validas ++;
        }
    }
    return validas === 0 ? 0 : total / validas;
}


function ventasPorCiudad(ventas, ciudad) {
    const ciudadBuscada = ciudad.trim().toLocaleLowerCase("es-CO");
    let total = 0;

    for (const venta of ventas) {
        const ciudadVenta = venta.ciudad.trim().toLocaleLowerCase("es-CO");

        if (ciudadVenta === ciudadBuscada) {
            total += valorVenta(venta);
        }
    }

    return total;
}

function totalVendidoM (ventas) {
    return ventas.reduce((total, venta) => {
        return total + valorVenta(venta);}, 0);
}

function unidadesVendidasM (ventas) {
    return ventas.reduce((unidades, venta) => {
        return unidades + venta.cantidad;}, 0);
}


const ventasPorCiudadM = (ventas) => {
    const acumulador = {};

    for (const venta of ventas) {
        const ciudad = venta.ciudad.trim();
        const clave = ciudad.toLowerCase();

        if (acumulador[clave] === undefined) {
            acumulador[clave] = {
                ciudad: ciudad,
                total: 0
            };
        }

        acumulador[clave].total += valorVenta(venta);
    }

    return Object.values(acumulador);
};




function totalPorCiudad(ventas, ) {
    return ventas.reduce((totales, venta) => {
        const ciudad = venta.ciudad.trim().toLocaleLowerCase("es-CO");
        const nombreCiudad = ciudad.replace(/^./u, letra => letra.toLocaleUpperCase("es-CO"));
         
        if (totales[nombreCiudad] === undefined) {
            totales[nombreCiudad] = 0;
        }
      
        totales[nombreCiudad] += valorVenta(venta);
        return totales;
    }, {});
}

function unidadesPorProducto(ventas) {

    let acum = {};

    for (const venta of ventas) {

        if (acum[venta.producto] === undefined) {
            acum[venta.producto] = 0;
        }

        acum[venta.producto] += venta.cantidad;
    }

    return acum;
}

function topProductosPorValor(ventas, k) {

    let acum = {};


    for (const venta of ventas) {

        if (acum[venta.producto] === undefined) {
            acum[venta.producto] = 0;
        }

        acum[venta.producto] += valorVenta(venta);
    }


    let productos = Object.entries(acum);


    productos.sort((a, b) => b[1] - a[1]);


    return productos.slice(0, k);
}



function ventasDelDia(ventas, fecha) {
    return ventas.reduce((resumen, venta) => {
        if (venta.fecha === fecha) {
            resumen.cantidad += venta.cantidad;
            resumen.valor += valorVenta(venta);
        }

        return resumen;
    }, { cantidad: 0, valor: 0 });
}

 function totalVendidoInstrumentado(ventas, contadorTotal) {
    let total = 0
    for (const venta of ventas) {
        total += valorVenta(venta)
        contadorTotal.operaciones++
    }
    return total 
 }

 function ventaMayorInstrumentada(ventas, contadorMayor) {
    let mayor = null
    for (const venta of ventas) {
        contadorMayor.operaciones++; // Visitar una venta
        contadorMayor.operaciones++; // Comprobar si mayor es null

        if (mayor === null) {
            mayor = venta;
        } else {
            contadorMayor.operaciones++; // Comparar los valores

            if (valorVenta(venta) > valorVenta(mayor)) {
                mayor = venta;
            }
        }
    }

    return mayor;
}

function totalPorCiudadInstrumentada (ventas, contadorPorCiudad) {
    return ventas.reduce ((totales, venta) => {
        contadorPorCiudad.operaciones++;

        const ciudad = venta.ciudad.trim().toLocaleLowerCase("es-CO");
        const nombreCiudad = ciudad.replace(/^./u, letra => letra.toLocaleUpperCase("es-CO"));

        contadorPorCiudad.operaciones++;

        if (totales[nombreCiudad] === undefined) {
            totales[nombreCiudad] = 0;
        }

        totales[nombreCiudad] += valorVenta(venta);

        return totales;
    }, {});
}

function primeraVentaInstrumentada(ventas, contadorPrimera) {
    contadorPrimera.operaciones++;

    if (ventas.length === 0) {
        return null;
    }

    contadorPrimera.operaciones++;
    return ventas[0];
}

function clientesRecurrentes(ventas) {
    const recurrentes = [];

    for (let i = 0; i < ventas.length; i++) {
        for (let j = i + 1; j < ventas.length; j++) {
            if (
                ventas[i].cliente === ventas[j].cliente &&
                !recurrentes.includes(ventas[i].cliente)
            ) {
                recurrentes.push(ventas[i].cliente);
            }
        }
    }

    return recurrentes;
}
function clientesRecurrentesSet(ventas){
    const vistos = new Set();
    const recurrentes = new Set();
    for (const venta of ventas){
        if (vistos.has(venta.cliente)) {
            recurrentes.add(venta.cliente);}
        else {
            vistos.add(venta.cliente)
        ;}
    }
    return [... recurrentes]

}

function totalCiudadCadena(ventas, ciudad) {
    const ciudadNormalizada = ciudad.trim().toLowerCase();

    return ventas
        .map(venta => ({
            ...venta,
            ciudad: venta.ciudad.trim().toLowerCase()
        }))
        .filter(venta => venta.ciudad === ciudadNormalizada)
        .map(venta => valorVenta(venta))
        .reduce((total, valor) => total + valor, 0);
}


function totalCiudadUnaPasada(ventas, ciudad) {
    const ciudadNormalizada = ciudad.trim().toLowerCase();
    let total = 0;

    for (const venta of ventas) {
        const ciudadVenta = venta.ciudad.trim().toLowerCase();

        if (ciudadVenta === ciudadNormalizada) {
            total += valorVenta(venta);
        }
    }

    return total;
}
function comprasPorCliente(ventas) {
    const compras = new Map();

    for (const venta of ventas) {
        const cliente = venta.cliente;

        if (compras.has(cliente)) {
            compras.set(cliente, compras.get(cliente) + 1);
        } else {
            compras.set(cliente, 1);
        }
    }

    const recurrentes = [];

    for (const [cliente, cantidad] of compras) {
        if (cantidad > 1) {
            recurrentes.push(cliente);
        }
    }

    return recurrentes;
}

function comboRegalo(catalogo, valor) {
    const combo = [];

    for (let i = 0; i < catalogo.length; i++) {
        for (let j = i + 1; j < catalogo.length; j++) {
        if (catalogo[i].precio + catalogo[j].precio === valor) {
            return [catalogo[i], catalogo[j]];
            }    
        }
    }

    return null;
}

function comboRegaloOptimizado(catalogo, valor) {
    const preciosVistos = new Map();

    for (const producto of catalogo) {
        const complemento = valor - producto.precio;

        if (preciosVistos.has(complemento)) {
            return [preciosVistos.get(complemento), producto];
        }

        preciosVistos.set(producto.precio, producto);
    }

    return null;
}

function productoEstrellaPorCiudad(ventas) {
    const ciudades = new Map();

    // Primer recorrido: contar productos por ciudad
    for (const venta of ventas) {
        const ciudad = venta.ciudad.trim().toLowerCase();
        const producto = venta.producto;

        if (!ciudades.has(ciudad)) {
            ciudades.set(ciudad, {
                nombre: venta.ciudad.trim(),
                productos: new Map()
            });
        }

        const registroCiudad = ciudades.get(ciudad);
        const productos = registroCiudad.productos;

        productos.set(producto, (productos.get(producto) || 0) + 1);
    }

    // Segundo recorrido: encontrar el producto más vendido de cada ciudad
    const estrellas = {};

    for (const [ciudad, registro] of ciudades) {
        let productoEstrella = null;
        let maximo = 0;

        for (const [producto, cantidad] of registro.productos) {
            if (cantidad > maximo) {
                maximo = cantidad;
                productoEstrella = producto;
            }
        }

        estrellas[registro.nombre] = {
            producto: productoEstrella,
            apariciones: maximo
        };
    }

    return estrellas;
}

function primerClienteUnico(ventas) {
    const frecuencias = new Map();

    // Primer recorrido: contar las compras de cada cliente
    for (const venta of ventas) {
        const cliente = venta.cliente;

        frecuencias.set(cliente, (frecuencias.get(cliente) || 0) + 1);
    }

    // Segundo recorrido: encontrar el primer cliente único
    for (const venta of ventas) {
        if (frecuencias.get(venta.cliente) === 1) {
            return venta.cliente;
        }
    }

    return null;
}
    
function mejorSemanaBruta(dias, k) {
    if (!Array.isArray(dias) || k <= 0 || k > dias.length) {
        return null;
    }

    let mejorTotal = 0;
    let mejorInicio = 0;

    for (let i = 0; i <= dias.length - k; i++) {
        let total = 0;

        for (let j = i; j < i + k; j++) {
            total += dias[j];
        }

        if (total > mejorTotal) {
            mejorTotal = total;
            mejorInicio = i;
        }
    }

    return {
        total: mejorTotal,
        diaInicio: mejorInicio + 1
    };
}

function mejorSemana(dias, k) {
    if (!Array.isArray(dias) || k <= 0 || k > dias.length) {
        return null;
    }

    let totalActual = 0;

    // Calcular la primera ventana
    for (let i = 0; i < k; i++) {
        totalActual += dias[i];
    }

    let mejorTotal = totalActual;
    let mejorInicio = 0;

    // Desplazar la ventana
    for (let i = k; i < dias.length; i++) {
        totalActual += dias[i];
        totalActual -= dias[i - k];

        if (totalActual > mejorTotal) {
            mejorTotal = totalActual;
            mejorInicio = i - k + 1;
        }
    }

    return {
        total: mejorTotal,
        diaInicio: mejorInicio + 1
    };
}

function parMasCercano(catalogo, presupuesto) {
    if (!Array.isArray(catalogo) || catalogo.length < 2) {
        return null;
    }

    const ordenados = [...catalogo].sort(
        (a, b) => a.precio - b.precio
    );

    let izquierda = 0;
    let derecha = ordenados.length - 1;

    let mejorPar = null;
    let mejorTotal = 0;

    while (izquierda < derecha) {
        const total = ordenados[izquierda].precio + ordenados[derecha].precio;

        if (total <= presupuesto) {
            if (total > mejorTotal) {
                mejorTotal = total;
                mejorPar = [ordenados[izquierda], ordenados[derecha]];
            }

            izquierda++;
        } else {
            derecha--;
        }
    }

    return mejorPar
        ? { productos: mejorPar, total: mejorTotal }
        : null;
}
module.exports = {
    valorVenta,
    totalVendido,
    totalVendidoM,
    unidadesVendidas,
    unidadesVendidasM,
    ventasPorCiudad,
    ventasPorCiudadM,
    ventaMayor,
    ticketPromedio,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia,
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
};