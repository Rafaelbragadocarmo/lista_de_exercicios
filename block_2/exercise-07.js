// frete da loja virtual
let price = Number(prompt("qual o preço?"))
let weight = Number(prompt("qual é o peso? (kg)"))
var frieght = "gratis"
if (weight <= 1 ){
    var frieght = 15
       
}else if (weight <=5){
    var frieght = 25
}
else{
    var frieght = 25 + (4 * (weight - 5))
}
console.log(`o frete vai ser ${frieght}`)
var frieght = 0
console.log(`no total vai ser ${(price + frieght).toFixed(2)}R$ `)
