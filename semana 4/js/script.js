//Aquí inicia el script del Index
/*

*/
let variablenumerica=5;
let variabletexto='Curso: "Programacion Aplicada II"';
let variableperiodo;
/*
console.log(variablenumerica);
console.log(variabletexto);
variableperiodo="2026-II";
console.log(variableperiodo);*/

let nombre="Yover ivan";
let apellido="Bazan fernandez";
let edad=21;
let mascota=false;

console.log(nombre);
console.log(apellido);
console.log(edad);
console.log(mascota);

console.log(typeof(nombre));
console.log(typeof(apellido));
console.log(typeof(edad));
console.log(typeof(mascota));

let numeroA=0.1*100;
let numeroB=0.2*100;
const   NUMEROC=3;

console.log(Number(numeroA+numeroB).toFixed(2)/100);
console.log(Number(numeroB-numeroA)/100);
console.log(numeroA*NUMEROC/100);

let textoA="FULL";
let textoB="STACK";
const BLANCO=" ";

console.log(textoA+textoB);
console.log(textoB+1);
console.log(textoA+BLANCO+textoB);


function saludar(nombre, apellido, seriefavorita){
    alert("Hola "+nombre+" "+apellido+" tu serie favorita es "+seriefavorita);
}

//saludar("Yover", "Bazan", "Breaking Bad");
//saludar("Juan", "Perez", "The Office");

function sumar(numero1, numero2){
    return numero1+numero2;
}

let a=5;
let b=10;
console.log("La suma es :" + sumar(a, b));

function longitudnombre(nombre){
    return nombre.length;
}
console.log("Longitud del nombre es: "+longitudnombre(nombre));

