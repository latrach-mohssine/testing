//Math.sqrt جدر مربع
var prompt = require('prompt-sync')();
let x_1 = +prompt("nemper X 1")
let y_1 = +prompt("nemper Y 1")
let z_1 = +prompt("nemper Z 1")
let x_2 = +prompt("nemper X 2")
let y_2 = +prompt("nemper Y 2")
let z_2 = +prompt("nemper Z 2")
let Distance = Math.sqrt((x_2-x_1)**2+(y_2-y_1)**2+(z_2-z_1)**2)
console.log('la destance ',Distance)