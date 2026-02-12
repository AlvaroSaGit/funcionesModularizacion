// Diseña un sistema que permita simular las siguientes operaciones:
// • Depositar dinero, retirar dinero y consultar saldo.
// Cada operación debe estar representada por una función diferente y el saldo debe
// mantenerse actualizado entre operaciones.
// Aplica ciclos para permitir múltiples operaciones hasta que el usuario decida salir.

import {consultarSaldo,depositarSaldo,retirarSaldo} from "./calculo/index.js";
import promptSync from 'prompt-sync';
// Variable para mantener el while activo por defecto
let continuar = true;
// usar prompt
const prompt = promptSync();

// Opcion para navegar en el menu
let opcion;

// Saldo inicial
let saldo=5000;
// Para añadir y retirar
let monto;

while(continuar){
    console.log("\n-----------MENU----------");
    console.log("1. Depositar\n2. Retirar\n3. Consultar\n4. Salir");
    opcion = prompt("Ingrese el numero: ");
    
    // DEPOSITAR
    if(opcion=="1"){
        monto = parseFloat(prompt("Cantidad a depositar: "));
        saldo = depositarSaldo(saldo,monto);
    }
    // RETIRAR
    else if (opcion=="2"){
        monto = parseFloat(prompt("Cantidad a Retirar: "));
        saldo = retirarSaldo(saldo, monto);
    }
    // CONSULTAR
    else if (opcion=="3"){
        consultarSaldo(saldo);
    }
    // Salir
    else if (opcion=="4"){
        console.log("Gracias por usar nuestro programa");
        continuar=false;
    }
    else{
        console.log("Ha ingresado algo erroneo");
    }
}
