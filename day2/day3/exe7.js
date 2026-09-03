// var prompt = require("prompt-sync")()
// let n = Number(prompt("your number: "))
// let n_1 = parseInt((n/10000)%10)
// let n_2 = parseInt((n/1000)%10)
// let n_3 = parseInt((n/100)%10)
// let n_4 = parseInt((n/10)%10)
// let n_5 = parseInt((n/1)%10)
// console.log(String(n_5)+String(n_4)+String(n_3)+String(n_2)+String(n_1))
var prompt = require("prompt-sync")();
let n = Number(prompt("your numbre"));
let rev = 0;
while(n>0)
{       
    let mod = n%10;
    rev = (rev*10)+mod;
    n = parseInt(n/10);
}
console.log(rev);