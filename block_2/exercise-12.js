// prioridade do chamado
let urgency = Number(prompt("Qual o nivel de urgencia (1-3)"))
let impact = Number(prompt("Qual o nivel de impacto(1-3)"))
let priority = urgency + impact
if (priority === 6) {
    console.log("P1 Crítico")
}
else if (priority === 5) {
    console.log("P2 Alto")
}
else if (priority >= 3) {
    console.log("P2 Médio")
}
else console.log("P4 Baixo")
