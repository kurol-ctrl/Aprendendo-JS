const prompt = require("prompt-sync")()

let name = prompt("Seu nome aqui: ")
let pontAtual = Number(prompt("Sua pontuação aqui: "))
let pontMin = 1000

console.log("Analisando seu perfil...")

if(pontAtual>=pontMin) 
    {
        console.log("APROVADO!", name, "Você atingiu os requisitos mínimos 😋")
    }

    else
        {
            console.log("REPROVADO!", name,"você não atingiu os requisitos mínimos de pontuação")
        }





//OLHAR DPS⚠️⚠️⚠️💥💥💥💥💥💥😱😱😱😱😡



// Exemplo de validação de pontuação 

let entradaUsuario = "Cem"; // O usuário digitou texto em vez do número 100 let pontuacaoConvertida = Number(entradaUsuario); 

// O segurança isNaN() entra em ação 

if (isNaN(pontuacaoConvertida)) { 

console.log("ERRO GRAVE: Você não digitou um número válido. Cadastro cancelado."); 

} else { 

console.log("Sucesso! Pontuação cadastrada: " + pontuacaoConvertida); 

}