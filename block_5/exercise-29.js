// o computador adivinha
let awser = 0
let guess = 0
let tries = 0
let roof = 100
let floor = 0
let right = 0
while (right === 0){
    if (tries === 0){
        guess = 50
    }
    tries++
    let awser = prompt(`é ${guess} seu numero? `)
    switch(awser){
        case "maior":
            floor = guess
            guess = Math.floor((floor+roof)/2)
            break
        case "menor":
            roof = guess
            guess = Math.floor(roof/2)
            break
        case "acertou":
            right = 1
            break
    }
}
console.log(`foram ${tries} para acertar`)
