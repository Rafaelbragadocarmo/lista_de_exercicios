// troco do caixa
let money = Number(prompt("qual é o troco?"))

let hun = Math.floor(money/100)
let resthun = money % 100
console.log(`${hun} notas de cem`)

let fifty = Math.floor(resthun/50)
let restfifty = resthun % 50
console.log(`${fifty} notas de cinquenta`)

let twenty = Math.floor(restfifty/20)
let restwenty = restfifty % 20
console.log(`${twenty} notas de vinte`)

let ten = Math.floor(restwenty/10)
let resten = restwenty % 10
console.log(`${ten} notas de dez`)

let five = Math.floor(resten/5)
let restfive = resten % 5 
console.log(`${five} notas de cinco`)

let two = Math.floor(restfive/2)
let restwo = restfive % 2
console.log(`${two} notas de dois`)
console.log(`${restwo} notas de um`)


