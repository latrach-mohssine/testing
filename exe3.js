var prompt = require('prompt-sync')();
let DistanceEnKm = +prompt("la distance en kilomètres");
let Yards = DistanceEnKm * 1093.61;
console.log("la distance en yards",Yards)