// bilheteria do cinema
let studied = prompt("O bilhete é 40, você é estudante? (s/n)")
let weekday = prompt("qual o dia da semana?")
let age = prompt("qual a sua idade?")
var result = 40


if (studied === "s"){
    result /= 2
}
else if (age <= 12){
    result /= 2
}
else if (age >= 60){
    result /= 2
}
else if(weekday === "terça"){
    result /= 2
}
console.log(`o bilhete será ${(result).toFixed(2)}R$ `)
