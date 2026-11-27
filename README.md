# Ultimate JavaScript | Hola Mundo
Mis apuntes del curso de Ultimate JavaScript de la academia Hola Mundo de Nicolas Schurmann

[Curso](https://academia.holamundo.io/courses/ultimate-javascript)

___
# Indice
* [Introducción](#introducción)
    * [Usos](#usos)
    * [ECMAScript](#ecmascript)
    * [Etiqueta de script](#etiqueta-de-script)
        * [Consol log](#consol-log)
        * [Referenciar](#referenciar)
* [Tipos](#tipos)
    * [Variables](#variables)
    * [Reglas](#reglas)
    * [Tipos de datos](#tipos-de-datos)
    * [Constantes](#constantes)
    * [Tipado Dinámico](#tipado-dinámico)
    * [Objetos](#objetos)
    * [Arrays (Arreglos|Colecciones)](#array-arreglos-colecciones)
    * [Funciones](#funciones)
        * [Argumentos y Parámetros](#argumentos-y-parámetros)
___

# Introducción
## Usos
* Desarrollo web
    * Frontend
    * Backend
    * Fullstack
* Desarrollo de aplicaciones móviles
    * iOS
    * Android
    * Cross-platform
* Desarrolo de aplicaciones de escritorio
    * Windows
    * macOS
    * Linux
* Microcontroladores
* Desarrollo de Frameworks
    * Vue
    * React
    * Angular
* Desarrollo de videojuegos
* Editores de código
    * Visual Studio Code

>[!NOTE]
> Framework y Librerias son diferentes. Un framework es una estructura de trabajo que proporciona una base sobre la cual se puede construir una aplicación, mientras que una librería es un conjunto de funciones y utilidades que se pueden usar según sea necesario.

Para comentar en JavaScript se utilizan los siguientes métodos:
* Comentario de una sola línea: `// ...`
* Comentario de múltiples líneas: `/* ... */`

## ECMAScript
Antes European Computer Manufacturers Association, ya no es un acrónimo ampliamente utilizado si no que es el propio nombre de la organización que define el estándar de JavaScript. En este caso ECMAScript seria los estandares ECMA 262 como tambien ECMAScript 2015 (ES6) y versiones posteriores. Este tiene un motor de ejecución que implementa dichas especificaciones llamado motor de JavaScript Engine V8 por Ryan Dahl.

## Etiqueta de script
La etiqueta `<script>` (`<script></script>`) se utiliza para incluir código JavaScript en un documento HTML. Puede colocarse dentro del `<head>` o al final del `<body>`; donde se recomienda para mejorar el rendimiento a excepcion de librerías externas. El código dentro de esta etiqueta se ejecuta cuando el navegador lo encuentra.
### Consol log
La función `console.log()` se utiliza para imprimir mensajes en la consola del navegador. Es útil para depuración y seguimiento del flujo de ejecución del código.
### Referenciar
Para referenciar un archivo JavaScript externo, se utiliza el atributo `src` dentro de la etiqueta `<script>`. Esto permite separar el código JavaScript del HTML y mantener una estructura más organizada.

Ejemplo:
```html
<script src="archivo.js"></script>
```
# Tipos
## Variables
* `let` Palabra reservada que se utiliza para declarar variables que pueden cambiar de valor a lo largo del tiempo. Tiene un alcance de bloque.
* `var` Palabra reservada que se utiliza para declarar variables con un alcance de función. A diferencia de `let`, las variables declaradas con `var` pueden ser redeclaradas y actualizadas dentro de su alcance.

>[!NOTE]
> Una variable sin valor inicial se considera `undefined` hasta que se le asigne un valor. Estas pueden ser un valor como tambien un tipo de dato.

## Reglas
* Los nombres de las variables deben comenzar con una letra, un guion bajo `_` o un signo de dólar `$`.
* No pueden comenzar con un número.
* No pueden ser iguales a palabras reservadas de JavaScript.
* Conversiones
    * UpperCamelCase (constantes)
    * camelCase (más común para variables y funciones)
    * snake_case
* JS es case sensitive, lo que significa que distingue entre mayúsculas y minúsculas en los nombres de las variables.
* Suele ser preferible crear variables en lineas separadas para mejorar la legibilidad del código.

## Tipos de datos
| Primitivos | Referencia |
| ---------- | ---------- |
| Number     | Array      |
| String     | Object     |
| Boolean    | Function   |
| Undefined  | Class      |
| Null       |            |

* `Stack` (almacenamiento en memoria de tipo LIFO, Last In First Out) no se puede expandir y es muy rápido.
* `Heap` (almacenamiento en memoria de tipo dinámico) se puede expandir y es más lento que el stack. Aqui se guardan los tipos de datos de referencia.

## Constantes
* `const` Palabra reservada que se utiliza para declarar constantes, es decir, variables cuyo valor no puede cambiar una vez asignado. Tiene un alcance de bloque.

## Tipado Dinámico
| Tipado Estático                                      | Tipado Dinámico                |
| ---------------------------------------------------- | ------------------------------ |
| Se define el tipo de dato y no permite ser cambiado. | Puede cambiar de tipo de dato. |

<b>JavaScript es un ejemplo de lenguaje de tipado dinámico.</b>

* `typeof` Operador que se utiliza para obtener el tipo de dato de una variable en tiempo de ejecución.
Ejemplo:
```javascript
let numero = 42;
console.log(typeof numero); // "number"
let nombre = "Hola mundo";
console.log(typeof nombre); // "string"
```

## Objetos
Es un tipo de dato de referencia que permite almacenar múltiples valores y propiedades bajo un mismo nombre. Los objetos se definen utilizando llaves `{}` y pueden contener pares llave|propiedad-valor. 
<br>
Ejemplo:
<br>
```javascript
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
``` 
Esto es un ejemplo de un <b>objeto literal</b>.

>[!NOTE]
> Se usa mucho `objeto.propiedad` pero se prefiere `objeto["propiedad"]`, ya que funciona para pasarle propiedades dinámicas.

## Arrays (Arreglos|Colecciones)
Listado: <br>
Ejemplo:
<br>
```javascript
let animales = ["chanchito", "caballo"];

console.log(animales); // ["chanchito", "caballo"]
console.log(animales[0]); // "chanchito"

animales[2] = "dragón"; // Agregamos un nuevo elemento en la posición 2
console.log(animales) // ["chanchito", "caballo", "dragón"]

animales[10] = "pez"; // Agregamos un nuevo elemento en la posición 10
console.log(animales); // ["chanchito", "caballo", "dragón", empty × 7, "pez"]
console.log(animales[7]); // undefined

console.log(typeof animales); // "object" -> Los arrays son de tipo objeto en JavaScript. Por lo que se puede acceder a sus elementos mediante índices y propiedades.
console.log(animales.length); // 11
```

## Funciones
Las funciones son bloques de código que se pueden reutilizar y ejecutar cuando se necesiten. Se definen utilizando la palabra clave `function` seguida del nombre de la función y paréntesis `()`. Pueden recibir parámetros y devolver valores.
<br>
Ejemplo:
<br>
```javascript
function saludar(){
    console.log("Hola mundo");
}
saludar(); // "Hola mundo"

function suma(){
    return 2 + 2;
}
console.log(suma()); // 4
```

### Argumentos y Parámetros
Los argumentos son los valores que se pasan a una función cuando se llama, mientras que los parámetros son las variables que se definen en la función para recibir esos valores.
<br>
Ejemplo:
<br>
```javascript
function suma(a, b){
    console.log(arguments); // [5, 6, 1, 2, 3]
    return a + b;
}

let resultado = suma(5, 6, 1, 2, 3);
let resultado = suma(5, 6);
console.log(resultado); // 11

console.log(typeof suma); // "function"
```