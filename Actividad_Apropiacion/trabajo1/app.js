// Ejercicio 2 – Función con parámetros y retorno
// • Diseña una función llamada calcularPromedio que reciba tres notas y retorne el
// promedio final del estudiante.

// • Si el promedio es mayor o igual a 3.0, muestra un mensaje indicando que aprobó;
// de lo contrario, que reprobó.
// • Aplica operadores lógicos y condicionales.

function calcularPromedio(nota1,nota2,nota3){
    promedio = (nota1+nota2+nota3)/3
    if(promedio>=3){
        console.log("Ha Aprobado!");
    }
    else{
        console.log("Ha reprobado");
    }
}

let primera_nota = 3;
let segunda_nota = 6;
let tercera_nota = 8;

calcularPromedio(primera_nota,segunda_nota,tercera_nota);
