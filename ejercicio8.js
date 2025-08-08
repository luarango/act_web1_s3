/*### 8️⃣ Transporte con tarifa reducida  
**Archivo:** `src/ejercicio8.js`  
Declara:  
```js
let edad = 67;
let distanciaKm = 120;
let tarifaBase = distanciaKm * 0.21;
```
Aplica:  
- 20 % descuento si edad < 18  
- 40 % descuento si edad ≥ 65  
Imprime el precio final redondeado a 2 decimales.*/
let edad=67
let distanciaKm=120;
let tarifaBase=distanciaKm*0.21;
let descuento=0;
let precioFinal = tarifaBase * (1 - descuento);
if (edad <18){
    descuento = 0.20;
}
else if (edad >= 65){
    descuento = 0.40;
}
console.log(Math.round(precioFinal * 100) / 100);