let nombre = "Chanchito feliz";
let username = nombre || "Anónimo";
console.log(username); // "Chanchito feliz"

function fn1(){
    console.log("Soy función 1");
    return false;
}

function fn2(){
    console.log("Soy función 2");
    return true;
}

let x = fn1() && fn2(); // "Soy función 1" -> false, fn2() no se ejecuta por short-circuit
console.log(x); // false