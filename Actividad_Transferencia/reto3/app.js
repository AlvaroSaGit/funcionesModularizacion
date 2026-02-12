// Reto 3 – Sistema de facturación
// Crea un programa que reciba una lista de productos (nombre, precio, cantidad) y calcule:
// • Subtotal por producto.
// • Total sin IVA.
// • IVA total (19%).
// • Valor total a pagar.
// Aplica modularización y retorno de valores.
// Como desafío adicional, implementa la función final como función flecha.

import promptSync from "prompt-sync";
const prompt = promptSync();

import { calcularSubtotal } from './calculo/calcularSubtotal.js';
import { facturaFinal } from './calculo/generarFactura.js';

// Datos basicos
let nombre = prompt("Nombre del producto: ");
let precio = parseFloat(prompt("Precio unitario: "));
let cantidad = parseInt(prompt("Cantidad: "));

// Se le aplica el subtotal
let subtotalActual= calcularSubtotal(precio,cantidad);

// Resultados
console.log("\n-----Calculo-----")
console.log("Producto: "+nombre);
console.log("Sub total: $"+subtotalActual);
facturaFinal(subtotalActual);