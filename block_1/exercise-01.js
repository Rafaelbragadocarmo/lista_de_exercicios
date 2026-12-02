// racha da conta
let val = Number(prompt("valor da conta"))
let Penum = Number(prompt("quantidade se pessoas"))
let Qtip = prompt("gorjeta de 10%? (s/n)")




switch (Qtip) {
    case "s":
        var tip = 0.1
        break
    default:
        var tip = 0
        break
}


console.log(val)
console.log(Penum)
console.log(tip)


let ValTip = val * tip
let CompVal = val + ValTip
let diVal = CompVal / Penum
let FinalVal = diVal.toFixed(2)


console.log(`cada pessoa vai pagar ${FinalVal.toFixed(2)}R$`)
