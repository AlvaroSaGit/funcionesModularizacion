// • Diseña un algoritmo que permita determinar si un número es primo, usando
// modularización.
// • Divide la solución en varias funciones (por ejemplo: una para validar el número, otra
// para contar divisores y otra para mostrar el resultado final).
// • Aplica buenas prácticas de nombrado y claridad en el código.

// validar numero si es mayor a 0 y numerico
let numeroValido = (numero)=>{
    // retornara false o true
    return typeof numero == "number" && numero > 0;
}

function contarDivisores(numero){
    let contador = 0;
    for(let i=1;i<=numero;i++){
        // Se evalua cada numero hasta el numero ingresado
        // Viendo si la division da de residuo 0
        if(numero%i==0){
            contador++;
        }
    }
    return contador;
}

function esPrimo(numero){
    // Divisores
    let divisores = contarDivisores(numero);
    
    // Si falla la validacion
    if (!numeroValido(numero)){
        console.log("Error, numero invalido");
    }
    if(numeroValido(numero)){
        console.log("Cantidad de divisores: "+contarDivisores(numero));
    }

    if (divisores==2){
        console.log("Es primo");
    }
}

let numero = 9;

esPrimo(numero);

