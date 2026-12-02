// nota bonûs de presença
let grade1 = Number(prompt("Qual a primeira nota?"))
let grade2 = Number(prompt("Qual a segunda nota?"))
let presence = parseFloat(prompt("Qual a porcentagem de presença?"))
var situation = 0
var bonus = 0
var total = 0


if (presence < 75){
    var situation = 1
}
else if (presence >= 90) {
    var bonus = 0.5
}
var total = (grade1 + grade2) / 2 + bonus


if (total < 6) {
    var situation = 1
}
else if (total > 10) {
    var total = 10
}
if (situation === 0){
    console.log(`Aprovado! media ${total}`)
}
else console.log(`Reprovado! media ${total}`)
