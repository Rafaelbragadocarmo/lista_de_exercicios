// escada de blocos
let hight = Number(prompt("Qual o tamanho?")) // tamanho da escada
for (let lenth = 1; lenth <= hight; lenth++) { // o quando cada linha deve ter de #
    let line = ""
    for (let i = 1; i <= hight-lenth; i++) {
        line += " "
    }
    for (let i = 1; i <= lenth; i++) {
        line += "#"
    }
    console.log(line)
}
