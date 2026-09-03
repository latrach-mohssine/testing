var prompt = require("prompt-sync")()
let number = Number(prompt("your number: "))
for(let i =1;i<=number;i+=2){
    console.log(i)
}