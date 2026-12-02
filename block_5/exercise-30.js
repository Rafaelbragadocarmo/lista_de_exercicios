// desafio integrador: maquina de snacks
let water = {
    id : "A1",
    iten : "Água",
    price : 3.5,
    amount : 3,
    sells : 0 
}
let soda = {
    id : "A2",
    iten : "Refrigerante",
    price :6,
    amount :2,
    sells : 0 
}
let snack = {
    id : "B1",
    iten : "Salgadinho",
    price :7.5,
    amount :2,
    sells : 0 
}
let chocolate = {
    id : "B2",
    iten : "Chocolate",
    price :5,
    amount :1,
    sells : 0 
}
let exit = 0
let choice = 0
while (exit === 0){
    let ask = prompt(`${water.iten} estoque: ${water.amount} código: ${water.id} preço: ${water.price}
${soda.iten} estoque: ${soda.amount} código: ${soda.id} preço: ${soda.price}
${snack.iten} estoque: ${snack.amount} código: ${snack.id} preço: ${snack.price}
${chocolate.iten} estoque: ${chocolate.amount} código: ${chocolate.id} preço: ${chocolate.price}
'sair' paraterminar`)


switch (ask){
    case water.id:
        choice = water
        break
    case soda.id:
        choice = soda
        break
    case snack.id:
        choice = snack
        break
    case chocolate.id:
        choice = chocolate
        break
    case "sair":
        exit = 1
        break
}if (exit === 0){
    if (choice.amount != 0){
        let paid = choice.price
        
        while (paid !== 0){
            if(paid > 0){
            let pay = Number(prompt(`falta pagar ${paid.toFixed(2)}`))
            paid -= pay
            }
            else if(paid < 0){
                console.log(`troco de ${(paid*-1).toFixed(2)}`)
                paid += -1*paid
            }
        }
        choice.sells += 1
        choice.amount -= 1
    } else console.log("não temos esse produto")
    }
    
}
console.log(`${water.sells} ${water.iten}, total ${(water.sells*water.price).toFixed(2)}R$`)
console.log(`${soda.sells} ${soda.iten}, total ${(soda.sells*soda.price).toFixed(2)}R$`)
console.log(`${snack.sells} ${snack.iten}, total ${(snack.sells*snack.price).toFixed(2)}R$`)
console.log(`${chocolate.sells} ${chocolate.iten}, total ${(chocolate.sells*chocolate.price).toFixed(2)}R$`)

let totalmon = water.sells*water.price + soda.sells*soda.price +snack.sells*snack.price +chocolate.sells*chocolate.price
let totalsels = water.sells + soda.sells + snack.sells + chocolate.sells

console.log(`custo total ${totalmon.toFixed(2)}R$`)
console.log(`${totalsels} produtos comprados`)
