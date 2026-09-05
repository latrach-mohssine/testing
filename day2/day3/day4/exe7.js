var prompt = require("prompt-sync")();

let a = Number(prompt("a number"));

function onee(a){

    for(let i = a; i !==(-1); i--){

        console.log(i);

    }
}
onee(a);