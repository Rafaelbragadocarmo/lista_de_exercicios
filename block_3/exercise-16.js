// Status HTTP
var code = Number(prompt("Qual o código de codio?"))
switch(code){
    case 200:
        console.log("OK; requisição foi bem sucedida")
        break
    case 201:
        console.log("Created; requisição foi bem sucedida")
        break
    case 301:
        console.log("Moved permanently; mudou para um novo endereço")
        break
    case 400:
        console.log("bad request; servidor não pode processar uma requisição")
        break
    case 401:
        console.log("Unautorized; não possui credenciais de autentificação")
        break
    case 403:
        console.log("Forbidden; servidor recebeu o pedido, mas se recusa a autorizar")
        break
    case 404:
        console.log("Not found; o servidor não encontrou o recurso")
        break
    case 500:
        console.log("Internal server error, algo impediu o servidor de atender a solicitção")
        break
    default:
        console.log("2xx sucesso, 4xx erro do cliente, 500 erro do servidor")
    break
}
