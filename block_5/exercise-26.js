// carrinho de compras
let end = 0
let total = 0
let iten = 0
let morva = 0
let morit = 0

while (end === 0){
    let value = prompt("quanto custa o produto? (fim para sair)")
    switch(value){
        case "fim":
        end = 1
        break


        default:
        value = parseFloat(value)
        iten++
        if (value > morva) {
            morva = value
            morit = iten
        }
        total += value
        break
    }
}
if (total > 300){
    total -= total *0.1
}
console.log(`o item mais caro é o ${morit}, ${morva.toFixed(2)}R$`)
console.log(`total de ${iten} itens custanto ${total.toFixed(2)}R$`)