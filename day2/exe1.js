var prompt = require('prompt-sync')();
let number_1 = +prompt("number 1");
if((number_1%2)==0){
    console.log("impair")
}else((number_1%2)!==0);{
    console.log("pair")
}