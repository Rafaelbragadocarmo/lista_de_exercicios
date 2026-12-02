// poupança programada
let depin = Number(prompt("Quanto por mes"))
let month = Number(prompt("Por quantos meses?"))
let dep = 0
for (let i = 1; i <= month; i++) {
    dep += depin
    let balance = dep * 0.005
    dep += balance
    console.log(`mês ${i}, saldo ${dep.toFixed(2)}`)
   
}console.log(`total ${dep.toFixed(2)}`)
