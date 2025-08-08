/*Convierte la nota numérica (0-100) a letra e imprímela:
- 90-100 → "A"
- 80-89 → "B"
- 70-79 → "C"
- 60-69 → "D"
- < 60 → "F"*/
let nota = 90;
if 
(nota >= 90 && nota <= 100) {
    console.log("A");
} else if (nota >= 80 && nota < 89) {
    console.log("B");
} else if (nota >= 70 && nota < 79) {
    console.log("C");
} else if (nota >= 60 && nota < 69) {
    console.log("D");
} else if (nota < 60) {
    console.log("F");
}