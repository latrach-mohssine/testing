var prompt = require("prompt-sync")()
let number = Number(prompt("your number: "))
let total_number= 1
for (let i = 1; i<=number; i++){
    total_number= i*total_number
}
console.log(total_number)