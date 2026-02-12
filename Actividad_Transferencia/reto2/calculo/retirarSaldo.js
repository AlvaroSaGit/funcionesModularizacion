export function retirarSaldo(saldoActual, cantidad){
    // Si puede retirar la cantidad que tiene en el saldo actual
    if(saldoActual>cantidad){
        console.log("---Saldo Suficiente---\nSaldo actual: "+saldoActual);
        return saldoActual-cantidad;
    }
    else{
        console.log("---Saldo Insuficiente---");
    }
    
}