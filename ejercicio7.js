/*let precioUnitario = 25;
let cantidad = 60;
let precioFinal;
Aplica descuento sobre el total:
- 0 % si cantidad < 10
- 10 % si 10 ≤ cantidad < 50
- 20 % si cantidad ≥ 50
Imprime precioFinal redondeado a 2 decimales.*/
let precioUnitario = 25;
let cantidad = 60;      
let precioFinal = precioUnitario * cantidad;
let descuento=0;
let resultado = precioFinal * (1 - descuento);
let redondeado = Math.round(resultado * 100) / 100;
 if (cantidad < 10) {
     descuento = 0;
 }
 else if (cantidad >=10 && cantidad <50) {
     descuento = 0.10;
 }
 else if (cantidad >= 50) {
     descuento = 0.20;
 }
console.log (redondeado























)
