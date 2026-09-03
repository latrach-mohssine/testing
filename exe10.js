var prompt = require('prompt-sync')();
const pi = 3.14;
let r = +prompt(" rayon de la sphère : ");
let Volume = (4/3)*pi*r**3
console.log("volume is : ",Volume)
