import promptSync from "prompt-sync";
const prompt = promptSync();

import {numeroValido,determinarSigno,esPar,esPrimo} from "./calculo/index.js";

function principal(){
    let numero = parseInt(prompt("Ingrese un numero: "));
    /// Se evaluara negativo o positivo
    console.log("Determinar signo: "+determinarSigno(numero));
    // Es par o impar, segun si sale true o false
    console.log((esPar(numero))?"Es par":"Es impar");
    console.log("\nAnalisis si es primo");
    
    // Se evalua si es valido, es decir si es mayor a 0
    if(numeroValido(numero)){
        esPrimo(numero)
    }
}

principal();
