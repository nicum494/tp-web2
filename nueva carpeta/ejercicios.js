function ejercicio1(){

     let nombre = prompt("ingrese su nombre");
    
     let apellido = prompt("ingrese su apéllido");
    
     let edad = prompt("ingrese su edad");
    
    alert ('Hola,' +  nombre +  apellido + ' tienes,' + edad + 'años');
    
}
function ejercicio2(){
  let nombre = 'María';
  let apellido = 'Gonzáles'
  let carrera = 'tecnicatura en Programación';
  let nombreCompleto = nombre.concat(" " + apellido);
  alert(`la estudiante ${nombreCompleto} cursa en 5° año de la ${carrera}`);
}
function ejercicio3(){
 let nombre = prompt("ingrese su nombre");
 let apellido = prompt ("ingrese su apellido");
 let edad = prompt("ingrese su edad");
 console.log(`Mi nombre es ${nombre} ${apellido} y tengo ${edad} años`);
}

function ejercicio4() {

let nombre = 'Nicolás';
let apellido = 'Layan';

nombre = nombre.toLowerCase();
apellido= apellido.toLowerCase();
// utilizo toLowerCase() para poner en minuscula el nombre y el apellido por posibles irregularidades.
let nombreCompleto = nombre.concat(" " + apellido);
//uno el nombre y el apellido con concat().
console.log(nombreCompleto)
console.log(nombreCompleto.length);
console.log( nombreCompleto.includes("a"));

}

function ejercicio5(){
    let nombre=prompt("ingrtese su nombre");
    let apellido=prompt("ingrese su apellido");

    //declaro nombre y apellido


     nombre = nombre.toLowerCase();
     apellido= apellido.toLoweCase();

     //pongo nombre y apellido en minuscula


    nombre = nombre.charAt(0).toUpperCase() + nombre.slice(1);
    apellido = apellido.charAt(0).toUpperCase() + apellido.slice(1);

    //con .charAt(0) tomo la inicial del nombre y del apellido y con el .slice(1) agarro el resto, luego los vuelvo a unir con el + y ya tendria el nombre con la inicial mayuscula y el resto minuscula, lo mismo con el apellido.


     let nombreCompleto = nombre.concat(" " + apellido);

     //uno nombre + apellido.


     console.log("nombre formateado:" + nombreCompleto);

     //muestro el nombre formateado.


}

function ejercicio6(){
    let num1 = parseInt(prompt("ingrese un Numero entero"));
    let num2 = parseFloat(prompt("ingrese un numero con decimal"));
    //le pido al usuario q ingrese dos numeros, uno entero otro decimal. El parseInt guarda UNICAMENTE numero enteros, mientras que el parseFloat permite tmb numeros decimales.
    

    let sum = num1 + num2;
    let mult = num1 * num2;
    let doble = num1 * 2;

    console.log(sum, mult, doble);
    //muestra las operaciones.


    console.log(num2.toFixed(2));
    //muestra el numero decimal con 2 decimales nomas.
}

function ejercicio7(){
    let num = parseFloat(prompt("ingrese cualquier numero"));
    let num2 = parseFloat(prompt("ingrese cualquier numero"));
    let num3 = parseFloat(prompt("ingrese cualquier numero"));

    //pido q el usuario ingrese un numero, sea entero o decimal.


    let prom= (num + num2 + num3)/3


    //sumo los tres numeros y saco su promedio.


    console.log( "el promedio es: " prom.toFixed(2));

}

function ejercicio8(){

    let num = parseFloat(prompt("ingrese un numero"));
    let num2 = parseFloat(prompt("ingrese un numero"));
    Math.max(num, num2);
    Math.min(num, num2);
    Math.round(num, num2);
    Math.floor(num, num2);
    Math.ceil(num, num2);
    Math.random();

    console.log(Math.max, Math.min, Math.round, Math.floor, Math.ceil, Math.random);

}

