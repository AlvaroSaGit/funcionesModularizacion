// • Diseña un algoritmo que permita determinar si un número es primo, usando
// modularización.
// • Divide la solución en varias funciones (por ejemplo: una para validar el número, otra

// validar numero si es mayor a 0 y numerico
export let numeroValido = (numero)=>{
    // retornara false o true
    return typeof numero == "number" && numero > 0;
}
// Export para ser reutilizados en otro punto
export function contarDivisores(numero){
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

// Export para ser reutilizados en otro punto
export function esPrimo(numero){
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