let nome = prompt("Qual é o seu nome? ")
let renda = Number(prompt("Qual a sua renda mensal? "))

while (isNaN(renda) || renda <= 0) {
    renda = Number(prompt("Valor inválido! Digite um numero maior que zero: "))
}

let despesas = Number(prompt("Quantas despesas você deseja informar? (1 a 5)"))

if (despesas < 1) despesas = 1
if (despesas > 5) despesas = 5

let total = 0

for (let i = 1; i <= despesas; i++) {
    let desp = Number(prompt("Informe a despesa" + i + ":"))
    total += desp
}

let sobra = 0
let classificacao = ""

if (total > renda) {
    classificacao = " ⚠️ Atenção: você gastou mais do que ganhou "
} else {
    sobra = renda - total
    if (sobra >= renda * 0.30) {
        classificacao = " ✅ Ótimo: boa margem de sobra"
    } else {
        classificacao = "😊 Ok: dá para melhorar a sobra"
    }
}
   
let resultado =
    "Nome:  " + nome + "\n" +
    "Renda: R$ " + renda.toFixed(2) + "\n" +
    "Total de despesa:  R$" + total.toFixed(2) + "\n" +
    "Sobra:  R$" + sobra.toFixed(2) + "\n" +
    "Classificação: " + classificacao + "\n" 

    alert(resultado)

console.log(resultado)

