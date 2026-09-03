var prompt = require("prompt-sync")();
let a = Number(prompt("number a : "))

function total(a){
    let total_number= 1
for (let i = 1; i<=a; i++){
    total_number= i*total_number
}
return(total_number)
}
console.log(total(a))