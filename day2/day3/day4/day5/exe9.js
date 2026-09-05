var prompt = require("prompt-sync")();
let number = prompt("entre ton nombre: ")
let ee = 0
let space =" "
let final =""
while (number[ee] !== undefined){
if(number[ee]!==space){
    final= final+number[ee]
 }
  ee++

}
console.log(final)