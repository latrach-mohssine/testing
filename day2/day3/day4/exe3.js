var prompt = require("prompt-sync")();
let a = Number(prompt("number a : "))
let b = Number(prompt("number b: "));

function total(a,b){
if(a<b){
    return b;
}else if(a>b){
    return a;
}else{
  return "b=a";
}
}
console.log(total(a,b))