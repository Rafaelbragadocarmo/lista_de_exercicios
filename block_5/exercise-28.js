// quando o dinheiro dobra
let inves = Number(prompt("qual o valor investido"))
let income = parseFloat(prompt("qual a procentagem do rendimento?")/100)
let target = inves * 2
let time = 0
while (inves < target){
    time++
    inves += inves*income
}
console.log(`vai demorar ${time.toFixed(2)} meses`)
