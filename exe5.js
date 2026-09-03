var prompt = require('prompt-sync')();
const temperature = +prompt("la température en Celsius")
if(temperature<0){
    console.log("Solid")
}else if(0<=temperature<=100){
    console.log("Liquide")
}else if(temperature>=100){
    console.log("Gaz")
}