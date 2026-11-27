# Ultimate JavaScript | Hola Mundo
Mis apuntes del curso de Ultimate JavaScript de la academia Hola Mundo de Nicolas Schurmann

[Clase](https://academia.holamundo.io/courses/ultimate-javascript)

# Indice
* Introducción [#introducción]
    * Usos [#usos]
    * ECMAScript [#ecmascript]
    * Etiqueta de script [#etiqueta-de-script]
        * Consol log [#consol-log]
        * Referenciar [#referenciar]


---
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

# Variables
