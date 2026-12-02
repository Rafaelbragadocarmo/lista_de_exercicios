// palíndromo
let word = prompt("digite uma palavra")
let drow = ""
for (let i = word.length-1; i >= 0; i--) {
    drow += word[i]
   
}
console.log(drow)
if(drow === word){
    console.log(`${word} é um palíndromo`)
}else console.log(`${word} não é um palíndromo`)
