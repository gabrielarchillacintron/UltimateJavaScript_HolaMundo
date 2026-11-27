function suma(a, b){
    console.log(arguments) // 
    return a + b;
}

resultado = suma(5, 6, 1, 2, 3);
console.log(resultado); // 11

console.log(typeof suma) // "function"