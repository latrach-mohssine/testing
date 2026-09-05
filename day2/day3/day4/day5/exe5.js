var prompt = require("prompt-sync")();
let number = prompt("entre ton nombre: ")
let ee = 0
while (number[ee] !== undefined){
 
    ee++

}
let number2 ="";
  let ff=ee-1;
while(ff!==(-1)){
   //console.log(number[ff])
    
   number2=number2+number[ff]
   --ff
}
console.log(number2)