var prompt = require("prompt-sync")();
k =0;
numb= Number(prompt("entre"));

for(i=10;i>=1;i--){
     k = i*numb;
     console.log("",k);
}