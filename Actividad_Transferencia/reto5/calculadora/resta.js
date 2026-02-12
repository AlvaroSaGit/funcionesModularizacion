import validar from "./validar.js";

export function resta(a,b){
    if(!validar(a)){
        throw new Error("Tiene que ser numero");
    }
    if(!validar(b)){
        throw new Error("Tiene que ser numero");
    }
    return a-b;
}