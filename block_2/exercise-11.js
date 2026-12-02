//  qual plano de celular
let GBused = Number(prompt("Quanto GB você usa por mês"))
if (GBused < 14 ){
    console.log("Plano B")
}
else if(GBused <= 20){
    console.log("Plano A")
}
else console.log("Plano B")
