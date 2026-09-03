var prompt = require('prompt-sync')();
let Km_heur =+prompt(" la vitesse en kilomètres par heure");
let M_S = Km_heur *1000/3600;
console.log(" la transforme en mètres par seconde (m/s)",M_S)