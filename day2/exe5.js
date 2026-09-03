var prompt = require('prompt-sync')();
let years =+prompt("what is your year?");
console.log("1-Mois/n2-Jours/n3-Heures/n4-Minutes/n5-Secondes") 
let choise = prompt("chos from 1 to 5");
nember_of = 0
switch(choise){
    case ("1"):
     nember_of = years*12
     break
    case ("2"):
     nember_of = years*12*30 
     break
    case ("3"):
    nember_of =years
    case ("4"):
    case ("5"):
    default:
        console.log("good game")
}
