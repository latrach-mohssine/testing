var prompt = require('prompt-sync')();
let temperatureC = +prompt("la temperature en Celsius");
let k = temperatureC + 273.15
console.log("la temperature en kelvin " ,k);