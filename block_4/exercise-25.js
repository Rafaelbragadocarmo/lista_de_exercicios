// apuração da eleição do grêmio
let voteamount = Number(prompt("quantos votos"))
let can1 = {
    cname : "canditado1",
    num : 1,
    votes : 0
}
let can2 = {
    cname : "canditado2",
    num : 2,
    votes : 0
}
let can3 = {
    cname : "canditado3",
    num : 3,
    votes : 0
}
let nul = {
    cname : "nulo",
    num : 0,
    votes : 0
}


let canchosen = 0
let major = 0
let major2 = 0
let major3 = 0
let majorname = ""
let majorname2 = ""
let majorname3 = ""


for (let i = 0; i < voteamount; i++) {
    let vote = Number(prompt("Qual canditado?"))
    switch(vote){
        case can1.num:
        canchosen = can1
        break        
       
        case can2.num:
        canchosen = can2
        break
       
        case can3.num:
        canchosen = can3
        break
       
        case nul.num:
        canchosen = nul
        break
       
        default:
        canchosen = nul
        break
        }
    canchosen.votes++
                   
}
               
let votemor = [can1.votes, can2.votes, can3.votes, nul.votes]
let votename = [can1.cname, can2.cname, can3.cname, nul.cname]


for (let i = 0; i < votemor.length; i++) {
    if (votename[i] === "nulo"){}
   
    else if (votemor[i] > major){   // decide o maior número
        major = votemor[i]
        majorname = votename[i]
    }
    else if (votemor[i] === major2){   //se os três empatarem
        major3 = votemor[i]
        majorname3 = votename[i]
    }
    else if (votemor[i] === major){    // se os dois empatarem
        major2 = votemor[i]
        majorname2 = votename[i]
    }
}
if (major !== major2){
    console.log(`o canditado ganhador é o ${majorname} com ${major} votos`)
}
else if (major !== major3) {
    console.log(`empate entre ${majorname} e ${majorname2} com ${major} votos ambos`)
}
else console.log(`empate entre ${majorname}, ${majorname2} e ${majorname3} com ${major} votos todos`)


for (let i = 0; i < votemor.length; i++) {
    if (votename === "nulo"){
        console.log(`${votemor[i]} votos ${votename}s`)
    }else console.log(`o ${votename[i]} tem ${votemor[i]} votos`)    
}
