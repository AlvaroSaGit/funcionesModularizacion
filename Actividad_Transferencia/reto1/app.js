// Crea un programa modularizado que permita registrar el nombre y tres notas de un
// estudiante.
// Debe cumplir con las siguientes funciones:
// • Una función para calcular el promedio.
// • Una función para determinar si aprueba o reprueba.
// • Una función principal que muestre el mensaje final con nombre y resultado.
// Aplica retorno de valores y estructuras condicionales.

import {mostrarReporte} from "./calculo/mostrarReporte.js";

let nombre = "Carl";

let nota1=5;
let nota2=4;
let nota3=4;

mostrarReporte(nombre,nota1,nota2,nota3);