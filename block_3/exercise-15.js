// rodizio de São Paulo
let plate = Number(prompt("Qual o final da placa do carro?"))
let day = prompt("que dia é hoje?")
let time = Number(prompt("que horas são?"))
var control = 0
switch(plate){
    case 1:
    case 2:
        switch(day){
            case "segunda":
            control++
            break
    }
    break
    case 3:
    case 4:
        switch(day){
            case "terça":
            control++
            break
        }
    break
    case 5:
    case 6:
        switch(day){
            case "quarta":
            control++
            break
        }
    break
    case 7:
    case 8:
        switch(day){
            case "quinta":
            control++
            break
        }
    break
    default:
    switch(day){
        case "sexta":
            control++
            break
    }
}
if (time < 10) {
    if (time >= 7) {
        control++
    }
}
else if (time < 20) {
    if (time >= 17){
        control++
    }
}
switch (control) {
    case 2:
        console.log("não pode circular")
        break;


    default:
        console.log("pode circular")
        break;
}
