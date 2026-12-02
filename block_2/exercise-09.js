// saudação do horário
let time = Number(prompt("Que horas são?"))
let confir = time - Math.floor(time)


if (confir.toFixed(2) >= 0.6){
    console.log("horário não válido")
}


else if (confir.toFixed(2) < 0){
    console.log("horário não válido")
}


else if (time < 0) {
    console.log("horário não válido")
}


else if (time > 24) {
    console.log("horário não válido")
}


else if (time <= 5) {
    console.log("boa madrugada!")
}


else if (time <= 12) {
    console.log("bom dia!")
}


else if (time <= 18) {
    console.log("boa tarde!")
}


else if (time <= 23.59) {
    console.log("boa noite!")
}


else console.log("boa madrugada!")
