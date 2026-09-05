var prompt = require("prompt-sync")();
let number = prompt("entre ton nombre: ")
let cara = prompt("your caracter")
let ee = 0
var i =0
while (number[ee] !== undefined){
  
   if(number[ee]===cara){
  i++
    }
  ee++;
}
console.log(i)