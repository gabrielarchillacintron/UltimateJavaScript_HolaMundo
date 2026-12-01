// 1

function cualEsMayor(a, b){
    return (a > b) ? a : b;
    // if (a > b){
    //    return a; 
    // } else {
    //     return b;
    // }
}

let mayor = cualEsMayor(10, 5);
console.log('Ejercicio 1 = ',mayor)
 
///////////////////////////////////////////////////////////////

// 2

/**
 * medidas (ancho, alto)
 * 8K (7680x4320)
 * 4K (3840x2160)
 * 2K (2048x1080)
 * Full HD (1920x1080)
 * HD (1280x720)
 */

function nombreResolution(ancho, alto){
    let resolucion
    if (ancho > 7680 && alto > 4320) {
        resolucion = '8K';
    } else if (ancho >= 3840 && alto >= 2160) {
        resolucion = '4K';
    } else if (ancho >= 2048 && alto >= 1080) {
        resolucion = '2K';
    } else if (ancho >= 1920 && alto >= 1080) {
            resolucion = 'Full HD';
    } else if (ancho >= 1280 && alto >= 720) {
        resolucion = 'HD';
    } else resolucion = false
    return resolucion
};

let nombre = nombreResolution(1366, 768);
console.log('Ejercicio 2 = ',nombre)
nombre = nombreResolution(3840, 2160)
console.log('Ejercicio 2 = ',nombre)

///////////////////////////////////////////////////////////////

// 3

/**
 * Validar que indice no sea menor a cero y que el elemento exista en el array
 */

function getbyIdx(arr, idx){
    if (idx < 0 || arr.length <= idx){
        return 'No existe'
    }
    return arr[idx]
};

let resultado = getbyIdx([1, 2], 1)
console.log('Ejercicio 3 = ', resultado)

///////////////////////////////////////////////////////////////

// 4

/**
 * Imprimir numeros impares del 0 al 10
 */

console.log('Ejercicio 4')

function numerosImpares(){
    for (let i = 0; i < 11; i++) {
        if (i % 2){ // %==0 -> Falsy
            console.log('Impar ', i);
        }
    }
}

numerosImpares()

///////////////////////////////////////////////////////////////

// 5
// Suele ser ejercicio de entrevista tecnica

/**
 * Devolver numero menor y mayor de un array
 */

function getMenorMayor(arr) {
    let menor = arr[0]
    let mayor = arr[0]
    for (let numero of arr){
        menor = menor < numero ? menor : numero
        mayor = mayor > numero ? mayor : numero
        // if (numero < menor){
        //     menor = numero
        // } else if (numero > mayor){
        //     mayor = numero
        // }
    }
    return [menor, mayor];
}

let array = [2, 5, 7, 15, -5, -100, 55]
let numeros = getMenorMayor(array)
console.log('Ejercicio 5 = ', numeros)

///////////////////////////////////////////////////////////////

// 6

/**
 * Devuelve cantidad de numeros positivos de un array
 */

function cuantosPositivos(arr) {
    let count = 0
    for (let numero of arr) {
        if (numero > 0){
            count++
        }
    }
    return count
}

array = [2, 5, 7, 15, -5, -100, 55]
resultado = cuantosPositivos(array)
console.log('Ejercicio 6 = ', resultado)

///////////////////////////////////////////////////////////////

// 7

/**
 * Devuelve el precio del producto mas impuestos
 */

function precioCompleto(precio, impuesto) {
    impuestonumerico = Number((precio * impuesto).toFixed(2))
    // Este método de redondeo lo busqué
    return (precio + impuestonumerico)
}

resultado = precioCompleto(19.90, 0.15)
console.log('Ejercicio 7 = ', resultado)

///////////////////////////////////////////////////////////////

// 8

/**'
 * Toma un array de objetos y devuelve un array de pares
 */

function toPairs(arr) {
    let pares = []
    // let count = 1
    // for (let obj of arr){
    //     pares.push(count, obj)
    //     count++
    // }
    // return pares Mal!!!

    for (idx in arr){
        let elemento = arr[idx]
        pares[idx] = [elemento.id, elemento]
    }
    return pares
}

array = [{
    id: 1,
    name: 'Nicolas',
}, {
    id: 2,
    name: 'Felipe',
}, {
    id: 3,
    name: 'Chanchito',
}]

resultado = toPairs(array)
console.log('Ejercicio 8 = ', resultado)

// let pares = [
//     [1, { id: 1, name: "Nicolas"}],
//     [2, { id: 2, name: "Felipe"}],
//     [3, { id: 3, name: "Chanchito"}],
// ]

///////////////////////////////////////////////////////////////

// 9

/**
 * Devuelve un array de objetos en base a pares
 */

function toCollection(arr) {
    let collection = []
    for (idx in arr) {
        let elemento = arr[idx]
        collection[idx] = elemento[1]
        collection[idx].id = elemento[0]
    }
    return collection
}

let pares = [
    [1, { name: "Nicolas"}],
    [2, { name: "Felipe"}],
    [3, { name: "Chanchito"}],
]

resultado = toCollection(pares)
console.log('Ejercicio 9 = ', resultado)

// array = [{
//     id: 1,
//     name: 'Nicolas',
// }, {
//     id: 2,
//     name: 'Felipe',
// }, {
//     id: 3,
//     name: 'Chanchito',
// }]

///////////////////////////////////////////////////////////////

// 10

/**
 * Crear array de longitud N, y que sus elementos sean numeros de 1 hasta N.
 */

function crearArray(n) {
    let arr = []
    if (n <= 0){
        return arr
    }
    for (let i = 0; i < n; i++) {
        arr[i] = i + 1;
    }
    return arr
}

let longitud = 7
resultado = crearArray(longitud)
console.log('Ejercicio 10 = ', resultado)

