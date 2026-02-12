// • Crea un pequeño programa que calcule el valor total de una compra.
// • Debes usar al menos tres funciones:
// o Una función para calcular el subtotal (cantidad × precio).
// o Otra función para calcular el IVA (19%).
// o Una tercera función que retorne el total a pagar.
// • Usa retornos de valor y combina los resultados entre funciones.

function calcularSubtotal(cantidad,precio){
    return cantidad*precio;
}

function calcularIVA(subtotal){
    let iva=0.19;
    return subtotal*iva;
}

function totalPagar(cantidad,precio){
    let subtotal = calcularSubtotal(cantidad,precio);
    let impuesto = calcularIVA(subtotal);
    return subtotal+impuesto;
}

let cantidad = 4;

let precio = 1000;

total = totalPagar(cantidad,precio);

console.log(`Subtotal: $${calcularSubtotal(cantidad, precio)}`);
console.log(`Iva (19%): $${calcularIVA(calcularSubtotal(cantidad,precio))}`);
console.log(`\nTOTAL A PAGAR: $${total}`);
