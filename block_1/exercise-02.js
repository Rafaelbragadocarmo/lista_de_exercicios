// bilhete unico
let balance = Number(prompt("quanto tem no bilhete?"))
let Roundalance = balance.toFixed(2)
let trip = Roundalance / 5
let Roundtrip = Math.trunc(trip)
let rest = Roundalance % 5
let Roundrest = rest.toFixed(2)
console.log(`você tem ${Roundtrip} viagens`)
console.log(`você tem ${Roundrest}R$ sobrando`)
