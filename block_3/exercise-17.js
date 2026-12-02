// rastro do delivery
let statu = prompt("qual é o status do pedido")
switch(statu){
    case "P":
    case "A":
        console.log("pode ser cancelado")
        break
    case "S":
    case "E":
    case "C":
        console.log("não pode ser cancelado")
        break
    default:
        console.log("não pode ser cancelado")
        break
}
