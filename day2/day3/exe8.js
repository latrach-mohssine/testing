var prompt = require("prompt-sync")();
let n = Number(prompt("done n"));
let f0 = 0
let f1 = 1
let g =0
for(let i =2;i <=(n+1);i+=1){
     g=f0+f1;
     f0=f1;
     f1=g;
   console.log(g);
}

