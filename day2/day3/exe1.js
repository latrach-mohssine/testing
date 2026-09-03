var prompt = require("prompt-sync")();
let number = +prompt("shose from 1 to 10")
for (let i = 1;i <= 10;i++ ){
    total= i * number;
 console.log(total)
}