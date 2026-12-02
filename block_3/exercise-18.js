// casa de cambio
let R$ = Number(prompt("valor em R$")).toFixed(2)
let codemoney = prompt("para que moeda vai ser convertido? (USD)(EUR)(ARS)(JPY)")
switch(codemoney){
    case "USD":
        console.log(`Vai ser ${(R$ / 5.92 - ((R$/5.92)*0.02)).toFixed(2)}US$`) //dia 19/11 espero que não suba mais
        break
    case "EUR":
        console.log(`Vai ser ${(R$ / 6.51 -((R$/6.51)*0.02)).toFixed(2)}€`) // dia 19/11
        break
    case "ARS":
        console.log(`Vai ser ${(R$ / 0.0038 -((R$/0.0038)*0.02)).toFixed(2)}$`) // dia 19/11
        break
    case "JPY":
        console.log(`Vai ser ${(R$ / 0.037 - ((R$/0.037)* 0.02)).toFixed(2)}¥ `) // dia 19/11
        break
    default:
        console.log("moeda não valida")
        break
}
