// conta de luz
let consum = Number(prompt("qual o consumo de energia em kWh?"))
let banner = prompt("qual a bandeira?")
var bannernum = 0
switch (banner) {
    case "amarelo":
        var bannernum = 0.02
    break
    case "vermelha1":
        var bannernum = 0.04
    break
    case "vermelha2":
        var bannermum = 0.08
    break


}
console.log(`O preço total vai ser ${consum * (0.80+bannernum)}`)
