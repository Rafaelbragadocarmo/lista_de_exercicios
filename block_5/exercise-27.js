// bateria do celular
let batery = 100
let spend = Number(prompt("qual o consumo por hora?"))
let hours = 0
while (batery > 15){
    hours++
    batery -= spend
}
console.log(`a economia de energia em ${hours} horas`)
while (batery > 0){
    hours++
    batery -= spend/2
}
console.log(`a bateria durou ${hours} horas`)
