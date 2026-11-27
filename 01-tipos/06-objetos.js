let nombre = "Tanjiro";
let anime = "Demon Slayer"
let edad = 16;

let personaje = {
    nombre: "Tanjiro",
    anime: "Demon Slayer",
    edad: 16,
};

console.log(personaje); // { nombre: "Tanjiro", anime: "Demon Slayer", edad: 16 }
console.log(personaje.nombre); // "Tanjiro"
console.log(personaje["anime"]); // "Demon Slayer"

personaje.edad = 13; // Cambiamos la edad a 13
personaje["edad"] = 16; // Cambiamos la edad de nuevo a 16

delete personaje.anime; // Eliminamos la propiedad anime del objeto

console.log(personaje); // { nombre: "Tanjiro", edad: 16 }