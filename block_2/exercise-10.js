// margem consignavel
let wage = Number(prompt("qual o salario"))
let loan = Number(prompt("qual o valor de uma parcela do emprestimo?"))
let dif = loan.toFixed(2) / wage.toFixed(2)
if (dif <= 0.3){
    console.log("Emprestimo aprovado")
}
else {
    console.log(`Negado, maximo de emprestimo permitido é ${(wage * 0.3).toFixed(2)}R$`)
}
