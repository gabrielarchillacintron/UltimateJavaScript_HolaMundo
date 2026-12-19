# Ultimate JavaScript | Hola Mundo
**Mis apuntes del curso de Ultimate JavaScript de la academia Hola Mundo de Nicolas Schurmann**

![Imagen del curso Ultimate JavaScript Hola Mundo](/images/imagen_curso.jpg)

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
    * [Arrays](#arrays)
    * [Funciones](#funciones)
        * [Argumentos y Parámetros](#argumentos-y-parámetros)
* [Operadores](#operadores)
    * [Expression](#expression)
    * [Declaration](#declaration)
    * [Statement](#statement)
    * [Aritméticos](#aritméticos)
    * [Asignación](#asignación)
    * [Comparación](#comparación)
    * [Lógicos](#lógicos)
        * [Short-Circuit](#short-circuit)
    * [Bitwise](#bitwise)
    * [Ternaire (Ternario)](#ternaire-ternario)
* [Control de Flujo](#control-de-flujo)
    * [If](#if)
    * [Else](#else)
    * [While](#while)
    * [Do While](#do-while)
    * [For](#for)
    * [For Of](#for-of)
    * [For In](#for-in)
    * [Continue y Break](#continue-y-break)
    * [Switch](#switch)
* [Objetos](#objetos)
    * [Dinamico](#dinamico)
    * [Factory Function](#factory-function)
    * [Constructor](#constructor)
    * [Atajos Constructores](#atajos-constructores)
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

## Arrays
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

# Operadores
## Expression
* Lineas que evaluen en un valor.
    * Por ejemplo: `2 + 2`, `"Hola" + " Mundo"`, `true && false`, `miFuncion()`
* Son las unicas con las que se le puede efectuar un console.log directamente.
## Declaration
* let
* const
* function
* function*
* async function
* async function*
* class
* export
* import
<br>etc

## Statement
* if
* for
* while
* do...while
* switch
* try...catch
<br>etc

## Aritméticos
* `+` Suma
* `-` Resta
* `*` Multiplicación
* `/` División
* `%` Módulo|Restante de una división
* `**` Exponente
* `++` Incremento
    <br> Incremento prefijo: `++a` se incrementa antes de usar el valor.
    <br> Incremento sufijo: `a++` se incrementa después de usar el valor.
* `--` Decremento
    <br> Decremento prefijo: `--a` se decrementa antes de usar el valor.
    <br> Decremento sufijo: `a--` se decrementa después de usar el valor.


## Asignación
* `=` Asignación
* `+=` Asignación con suma
* `-=` Asignación con resta
* `*=` Asignación con multiplicación
* `/=` Asignación con división
* `%=` Asignación con módulo
* `**=` Asignación con exponente


## Comparación
* `==` Igualdad
    <br>Comprueba Valor sin importar el tipo.
* `===` Igualdad estricta <b>(Preferible)</b>
    <br>Comprueba Valor y tipo.
* `!=` Desigualdad
    <br>Comprueba Valor sin importar el tipo.
* `!==` Desigualdad estricta <b>(Preferible)</b>
    <br>Comprueba Valor y tipo.
* `>` Mayor que
* `<` Menor que
* `>=` Mayor o igual que
* `<=` Menor o igual que

## Lógicos
* `&&` AND lógico
* `||` OR lógico
* `!` NOT lógico
### Short-circuit
* `&&` Devuelve el <b>último valor evaluado</b> si todos son verdaderos.
* `||` Devuelove el <b>primer elemento verdadero</b>.

| Falsy     | Descripción          |
|-----------|----------------------|
| false     | Valor booleano falso |
| 0         | Número cero          |
| ''        | Cadena vacía         |
| null      | Valor nulo           |
| undefined | Valor no definido    |
| NaN       | Not a Number         |

## Bitwise
* `&` AND a nivel de bits
    <br> Escribe siempre y cuando ambos bits del byte tengan un 1.
    <br> 1 & 3 = 
    <br> 00000001
    <br> 00000011
    <br> =
    <br> 00000001 = 1

* `|` OR a nivel de bits
    <br> Escribe siempre y cuando al menos un bit del byte tenga un 1.
    <br> 1 | 3 = 
    <br> 00000001
    <br> 00000011
    <br> =
    <br> 00000011 = 3
    <br> --------
    <br> 1 | 4 = 
    <br> 00000001
    <br> 00000100
    <br> =
    <br> 00000101 = 5

## Ternaire (Ternario)
* `condición ? expr1 : expr2`
    <br> Si la condición es verdadera, se evalúa `expr1`, de lo contrario se evalúa `expr2`.

# Control de Flujo
## If
Estructura:
```javascript
if(condición){
    // expresión
}
```
## Else
Estructura:
```javascript
if(condición){
    // expresión
} else if (condición) {
    // expresión alternativa
} else {
    // expresión alternativa
}
```

## While
Estructura:
```javascript
while(condición){
    // expresión
}
```

## Do While
Estructura:
```javascript
do {
    // expresión
} while(condición);
```
Ejecuta y luego comprueba la condición.

## For
Estructura:
```javascript
for(inicialización; condición; incremento|terminación){
    // expresión
}
```
## For Of
Estructura:
```javascript
for(elemento of colección){
    // expresión
}
```
## For In
Estructura:
```javascript
for(clave in objeto){
    // expresión
}
```
>[!WARNING]
>No utilizar para acceder a elementos de un array.

## Continue y Break
* `continue` Salta a la siguiente iteración del bucle. Vuelve a realizar la comprobación de la condición del bucle.
* `break` Termina el bucle actual.
## Switch
Estructura:
```javascript
switch(expresión){
    case valor1:
        // expresión
        break;
    case valor2:
        // expresión
        break;
    default:
        // expresión por defecto
}
```

# Objetos
Estructura:
```javascript
let user = {
     email : 'nico@holamundo.io',
     name : 'Nicolas',
     direccion : {
        calle: 'Queen st',
        numero: 15,
    },
    active: true,
    recuperarClave: function (){
        console.log('Recuperando clave...')
    },
};
```
Los objetos pueden contener <b>funciones anonimas.</b>

## Dinamico
El hacer constante un objeto solo restringe a que se mantenga siendo un objeto, pero no impide que sus propiedades sean modificadas. 
* `Object.freeze(objeto)` Impide que se puedan modificar las propiedades del objeto. <br>
`const user = Object.freeze({});`
* `Object.seal(objeto)` Impide que se puedan agregar o eliminar propiedades del objeto, pero permite modificar las existentes.
<br>
`const user = Object.seal({});`

## Factory Function
Estructura:
```javascript
function createUser(email, name){
    return {
        email,
        name,
        active: true,
        recuperarClave: function (){ // metodo
            console.log('Recuperando clave...')
        }
    };
}
const user = createUser('nico@holamundo.io', 'Nicolas');
console.log(user);
```

## Constructor
Estructura:
```javascript
function User(email, name){
    this.email = email;
    this.name = name;
    this.active = true;
    this.recuperarClave = function (){ // metodo
        console.log('Recuperando clave...')
    }
}
const user = new User('nico@holamundo.io', 'Nicolas');
console.log(user);
```

## Atajos Constructores
* `new Object()` Crea un nuevo objeto vacío.
* `new Array()` Crea un nuevo array vacío.
* `new String()` Crea un nuevo objeto String.
* `new Number()` Crea un nuevo objeto Number.
* `new Boolean()` Crea un nuevo objeto Boolean.

Sus typeof devuelve 'object' en todos los casos. Estos se comportan distinto a los literales primitivos correspondientes. Los literarios pueden llegar a ser evaluados mientras que los objetos creados con los constructores no. <br>
Ejemplo:
```javascript
const s1 = '1 + 1';
const s2 = new String('1 + 1');

console.log(eval(s1)); // 2
console.log(eval(s2)); // [String: '1 + 1']
console.log(s2.valueOf()); // '1 + 1'
```