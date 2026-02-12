import { promedio } from "./promedio.js";
import { aprueba } from "./aprobar.js";

export function mostrarReporte(nombre, nota1,nota2,nota3){
    let promedioFinal = promedio(nota1,nota2,nota3);
    let estadoNota = aprueba(promedioFinal);
    // Se imprimen los resultados
    console.log("------REPORTE-----");
    console.log("Nombre: "+nombre);
    console.log("Promedio Obtenido: "+promedioFinal);
    console.log("Estado Final: "+estadoNota);
}
