// troco do caixa
let money = Number(prompt("qual é o troco?"))
let onehun  = Math.floor(money / 100)
money %= 100
money -= (onehun * 100)
console.log(`${onehun} notas de 100`)
console.log(money)


let fifty = Math.floor(money / 50)
console.log(`${fifty} notas de 50`)
money -= (fifty * 50)


let twen = Math.floor(money / 20)
console.log(`${twen} notas de 20`)
money -= (twen * 20)


let ten = Math.floor(money / 10)
console.log(`${ten} notas de 10`)
money -= (ten * 10)


let five = Math.floor(money / 5)
console.log(`${five} notas de 5`)
money -= (five * 5)


let two = Math.floor(money / 2)
console.log(`${two} notas de 2`)
money -= (two * 2)


let one = Math.floor(money / 1)
console.log(`${one} notas de 1`)
