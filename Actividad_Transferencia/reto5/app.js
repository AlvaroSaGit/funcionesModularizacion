import {suma, resta} from './calculadora/index.js';

try{
    console.log(resta(4,5));
    console.log(suma(5,5));
}catch (error){

    console.log(error.message);
}