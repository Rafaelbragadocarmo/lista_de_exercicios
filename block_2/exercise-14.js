// entrada a prova de erro
let teste = prompt("teste")
if (teste === null) {
    console.log("Operação cancelada === null")
}
else if (teste == null) {
    console.log("Operação cancelada == null")
}
else if (teste === "") {
    console.log("Nada foi digitado")
}
else if (teste !== NaN) {
    console.log(teste*2)
}
// toda vez que é clicado em cancelar, vai o === null
// quando só aperta ok vai em === ""
// se nenhum numero é digitado aparece NaN
// quando é um numero ele é duplicado
