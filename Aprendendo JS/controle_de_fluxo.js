const prompt = require("prompt-sync") ()

// switch & case = ele avalia o valor de uma variavel e liga a chave (switch) correspondente ao caso (case) adequado; break = parar; default = escolha errada
let opcaoEscolhida = prompt("Escolha um número entre 1, 2 e 3: ")

switch(opcaoEscolhida) {
    case "1": 
        console.log("Você ativou a função 1!")
        break
    
    case "2":
        console.log("Você ativou a função 2!")
        break

    case "3":
        console.log("Você ativou a função 3!")
        break

    default: //caso tenha feito a escolha errada
        console.log("Opa! Essa função que você chamou não existe! Escolha um número do menu")
        break
    
}