var prompt = require("prompt-sync")();
let number = prompt("entre ton nombre: ")
let ee = 0
let apper =""
while (number[ee] !== undefined){
    switch(number[ee]){
        case "a":
           apper+="A";
          break;
        case "b":
           apper +="B";
          break;
        case "c":
           apper +="C";
          break;
        case "d":
           apper +="D";
          break;
        case "e":
           apper +="E";
          break;
        case "f":
           apper +="F";
          break;
        case "g":
           apper +="G";
          break;
        case "h":
           apper +="H";
          break;
        case "i":
           apper +="I";
          break;
        case "j":
           apper +="J";
          break;
        case "k":
           apper +="K";
          break;
        case "l":
           apper +="L";
          break;
        case "m":
           apper +="M";
          break;
        case "n":
           apper +="N";
          break;
        case "o":
           apper +="O";
          break;
        case "p":
           apper +="P";
          break;
        case "q":
           apper +="Q";
          break;
        case "r":
           apper +="R";
          break;
        case "s":
           apper +="S";
          break;
        case "t":
           apper +="T";
          break;
        case "u":
           apper +="U";
          break;
        case "v":
           apper +="V";
          break;
        case "w":
           apper +="W";
          break;
        case "x":
           apper +="X";
          break;
        case "y":
           apper +="Y";
          break;
        case "z":
           apper +="Z";
          break;
        default:
            apper +=number[ee]
    }
    ee++
}
 console.log(apper)