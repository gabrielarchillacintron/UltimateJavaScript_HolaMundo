let animales = ["chanchito", "caballo"];

console.log(animales); // ["chanchito", "caballo"]
console.log(animales[0]); // "chanchito"

animales[2] = "dragón"; // Agregamos un nuevo elemento en la posición 2
console.log(animales) // ["chanchito", "caballo", "dragón"]

animales[10] = "pez"; // Agregamos un nuevo elemento en la posición 10
console.log(animales[7]); // undefined

console.log(typeof animales); // "object"
console.log(animales.length); // 11