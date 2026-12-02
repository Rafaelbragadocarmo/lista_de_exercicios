// etanol ou gasolina
let gas = Number(prompt("quanto esta a gasolina?"))
let etanol = Number(prompt("quanto esta o etanol?"))
let dif = etanol / gas


if (dif <= 0.7){
    console.log(`é melhor etanol, ${(dif * 100).toFixed(2)}% do preço da gasolina `)
}
else
    console.log(`é melhor gasolina, o etanol é ${(dif * 100).toFixed(2)}% do preço da gasolina `)
