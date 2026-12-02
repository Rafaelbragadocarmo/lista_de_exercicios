// tempo de download
let size = Number(prompt("Qual o tamanho do arquivo? GB"))


let speed = Number(prompt("Qual a velocidade da internet? (Mbps)"))


size *= 8192


let time = size / speed


console.log(`vai demorar ${time.toFixed(2)} segundos, ou ${(time / 60).toFixed(2)} minutos`)
