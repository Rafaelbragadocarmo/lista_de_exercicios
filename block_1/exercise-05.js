// custo de viagem
let dist = Number(prompt("Qual a distancia da viagem? (km)"))
let consumpt = Number(prompt("Qual o consumo? (km/l)"))
let consumed = dist / consumpt
let price = Number(prompt("quanto custa o litro?"))
let cost = consumed * price
console.log(`você vai gastar ${cost.toFixed(2)}R$ na ida e ${(cost * 2).toFixed(2)}R$ com a volta e cada km custa ${(cost / dist).toFixed(2)}R$`)
