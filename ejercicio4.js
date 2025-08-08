/*let a = 10;
let b = 3;
let operador = '*';   // puede ser + - * /
Imprime el resultado o "operador no válido".
Si b === 0 y operador === '/' imprime "indeterminado".*/
let a = 10;
let b = 3;  
let operador = '*';  
if (operador === '+') {
    console.log(a + b);
}
else if (operador === '-') {
    console.log(a - b);
} else if (operador === '*') {
    console.log(a * b);
} else if (operador === '/') {
    if (b === 0) {
        console.log("indeterminado");
    } else {
        console.log(a / b);
    }
} else {
    console.log("operador no válido");
}