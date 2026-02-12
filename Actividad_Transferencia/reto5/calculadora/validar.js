export default function validar(comprobar){
    if(typeof comprobar=='number'){
        return true;
    }
    else if (typeof comprobar!='number'){
        return false;
    }
}