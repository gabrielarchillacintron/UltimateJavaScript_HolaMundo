// Imprimir los números pares hasta llegar a 10.

let i = 0;
while(i < 10){
    if(i % 2 == 0){
        console.log("Número par", i);
    }
    i++
}

let animales = ["Chanchito", "Dragón", "Perrito"];
i = 0; // Reiniciar el contador para el siguiente while
while(i < animales.length){
    console.log(animales[i]);
    i++;
}