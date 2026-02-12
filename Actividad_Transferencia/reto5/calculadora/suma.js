import validar from "./validar.js";

export const suma= (a,b) =>{
    if(!validar(a)){
        throw new Error("Tiene que ser numero");
    }
    if(!validar(b)){
        throw new Error("Tiene que ser numero");
    }
    return a+b;
}

