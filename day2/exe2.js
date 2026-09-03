var prompt = require('prompt-sync')();
let c = prompt("entre un caracter")
switch(c){
    case ("a"):
    case ("e"):
    case ("i"):  
    case ("o"):
    case ("u"): 
    case ("y"):
        console.log("yes");
     break
     default:
        console.log("no");
    }


