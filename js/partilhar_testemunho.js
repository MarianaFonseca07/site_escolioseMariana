
// FORMULÁRIO DE TESTEMUNHO


// Quando o formulário é enviado
document.getElementById("formTestemunho")
  .addEventListener("submit", function (e) {

    // Impede o refresh da página
    e.preventDefault();


    // IR BUSCAR DADOS DO FORMULÁRIO


    let idade = document.getElementById("idade").value;
    let historia = document.getElementById("historia").value;


    // IR BUSCAR CHECKBOX SELECIONADOS


    let checks = document.querySelectorAll("input[name='tratamento']:checked");

    let tratamentos = [];

    // Percorre todos os selecionados e guarda os valores
    checks.forEach(function (c) {
      tratamentos.push(c.value);
    });

    // VALIDAÇÕES


    // Idade não pode estar vazia nem ser 0 ou negativa
    // se não escreveu nada
    if (idade === "") {
      alert("Preenche a idade!");
      return;
    }

    // se escreveu mas é negativa ou 0
    if (idade <= 0) {
      alert("A idade tem de ser um valor positivo!");
      return;
    }

    // Tem de escolher pelo menos um tratamento
    if (tratamentos.length === 0) {
      alert("Seleciona pelo menos um tratamento!");
      return;
    }

    // História não pode estar vazia
    if (historia.trim() === "") {
      alert("Escreve a tua história!");
      return;
    }

   
    // CRIAR OBJETO DO TESTEMUNHO


    let novoTestemunho = {
      idade: idade,
      tratamentos: tratamentos,
      historia: historia
    };

   
    // BUSCAR TESTEMUNHOS ANTIGOS

    let testemunhos = JSON.parse(localStorage.getItem("testemunhos")) || [];
  
    // ADICIONAR NOVO TESTEMUNHO

    testemunhos.push(novoTestemunho);

    // GUARDAR NO LOCALSTORAGE

    localStorage.setItem("testemunhos", JSON.stringify(testemunhos));

    console.log(testemunhos);

    // MENSAGEM DE SUCESSO

    let mensagem = document.getElementById("mensagem");
    mensagem.innerText = "Testemunho enviado!";

    // LIMPAR FORMULÁRIO

    this.reset();

    // LIMPAR MENSAGEM DEPOIS DE 3s

    setTimeout(function () {
      mensagem.innerText = "";
    }, 3000);
  });