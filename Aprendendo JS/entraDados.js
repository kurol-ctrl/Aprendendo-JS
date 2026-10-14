//biblioteca externa (npm install "dependencia")

//entrada de dados
const prompt = require("prompt-sync") () //função que busca dependências externas instaladas


console.log("----------Cadastro de Novos Recrutas-------------")
let nomeJogador = prompt("Digite seu nome: ")
console.log("Seu nome é:", nomeJogador)

//calculadora
console.log("\n\n\nHora da Calculadora!!!\n Realizamos apenas somas")
let num1 = Number(prompt("Digite o primeiro número: "))
let num2 = Number(prompt("Digite o segundo número: "))
let numTotal = num1 + num2
console.log("A resposta é: ", numTotal)

//nota: prompt só lê string, com o nome ele lê números