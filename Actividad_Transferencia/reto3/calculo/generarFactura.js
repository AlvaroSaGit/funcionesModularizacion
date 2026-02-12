import {calcularIVA} from "./calcularIva.js";
import {calcularSubtotal} from "./calcularSubtotal.js";

export const facturaFinal = (totalAcumulado) => {
    let impuesto = calcularIVA(totalAcumulado);
    let totalPagar = totalAcumulado+impuesto;

    console.log("------RESULTADOS------");
    console.log("Subtotal: $"+totalAcumulado);
    console.log("IVA 19%: $"+impuesto);
    console.log("Total: $"+totalPagar);
}
 