var prompt = require("prompt-sync")();
function fabonatcci(n){

let f0 = 0
let f1 = 1
let g =0
for(let i =2;i <=(n);i+=1){
     g=f0+f1;
     f0=f1;
     f1=g;
}
return g;
}
n = Number(prompt("done n"));
console.log(fabonatcci(n))
