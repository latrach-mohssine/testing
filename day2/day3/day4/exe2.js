var prompt = require("prompt-sync")();
let a = Number(prompt("number a : "))
let b = Number(prompt("number b: "));

function total(a,b){
return a*b;
}
console.log(total(a,b))