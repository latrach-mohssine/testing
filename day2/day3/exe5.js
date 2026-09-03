var prompt = require("prompt-sync")()
const number = Number(prompt("number"))
const numb = Number(prompt("number exposant"))
let total = 0
for(let i = 1;i<numb;i++){
   total= total+(number*number)
    console.log(total)

}
