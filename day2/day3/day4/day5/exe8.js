var prompt = require("prompt-sync")();
let number = prompt("entre ton nombre: ")
let ee = 0
let apper =""
while (number[ee] !== undefined){
    switch(number[ee]){
        case "A":
           apper+="a";
          break;
        case "B":
           apper +="b";
          break;
        case "C":
           apper +="c";
          break;
        case "D":
           apper +="d";
          break;
        case "E":
           apper +="e";
          break;
        case "F":
           apper +="f";
          break;
        case "G":
           apper +="g";
          break;
        case "H":
           apper +="h";
          break;
        case "I":
           apper +="i";
          break;
        case "J":
           apper +="j";
          break;
        case "K":
           apper +="k";
          break;
        case "L":
           apper +="l";
          break;
        case "M":
           apper +="m";
          break;
        case "N":
           apper +="n";
          break;
        case "O":
           apper +="o";
          break;
        case "P":
           apper +="p";
          break;
        case "Q":
           apper +="q";
          break;
        case "R":
           apper +="r";
          break;
        case "S":
           apper +="s";
          break;
        case "T":
           apper +="t";
          break;
        case "U":
           apper +="u";
          break;
        case "V":
           apper +="v";
          break;
        case "W":
           apper +="w";
          break;
        case "X":
           apper +="x";
          break;
        case "Y":
           apper +="y";
          break;
        case "Z":
           apper +="z";
          break;
        default:
            apper +=number[ee]
    }
    ee++ 
}
 console.log(apper)