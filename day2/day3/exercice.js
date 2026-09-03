var prompt = require("prompt-sync")();
let age = Number(prompt("your age"));
const wecend = prompt("1 chose or 2")
if(age<5){
    console.log("prix = 10")
}else if(5<=age && age<=24 ){
    if(wecend ==1){
        console.log("your prix 80")
        
    }else{
        console.log("your prix 70")
    }
}else if(24<age && age<=65){
   if(wecend ==1){
        console.log("your prix 60")
        
    }else{
        console.log("your prix 55")
    }  
}else{
    console.log("prix is 40")
}