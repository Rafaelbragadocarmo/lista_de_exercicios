// raio-x da frase
let frase = prompt("escreva a frase")
let vowel = 0
let conso = 0
let space = 0
let number = 0
for (let i = 0; i < frase.length; i++) {
    let letter = frase[i].toLowerCase();
    switch(letter){
        case "a":
        case "e":
        case "i":
        case "o":
        case "u":
            vowel++
            break
        case "1":
        case "2":
        case "3":
        case "4":
        case "5":
        case "6":
        case "7":
        case "8":
        case "9":
        case "0":
            number++
            break
        case " ":
            space++
            break
        default:
            conso++
            break
        }
    } console.log(`Esta frase tem ${vowel} vogais, ${conso} consoantes, ${space} espaços e ${number} numeros`)
