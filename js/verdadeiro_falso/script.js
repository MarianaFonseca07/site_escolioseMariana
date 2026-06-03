import quizData from "./data.js";

// página atual do quiz (0 = primeira página, 1 = segunda)
let pagina = 0;

// guarda as respostas do utilizador (true/false por índice)
let respostas = [];

// elementos do HTML
let quizEl = document.getElementById("quiz");
let btnNext = document.getElementById("next");
let resultadoEl = document.getElementById("resultado");
let erroEl = document.getElementById("erro");



// MOSTRAR PERGUNTAS DA PÁGINA

function mostrarPagina() {
  quizEl.innerHTML = "";

  // topo do quiz (imagem + título)
  let topo = document.createElement("div");
  topo.classList.add("quiz-topo");

  topo.innerHTML = `
    <img src="/img/icones/verdadeiro e falso.png">
    <div>
      <h3>Verdadeiro e falso</h3>
      <p>Responde às perguntas abaixo.</p>
    </div>
  `;

  quizEl.appendChild(topo);

  // linha decorativa
  quizEl.appendChild(document.createElement("div")).classList.add("linha");

  // define intervalo de perguntas por página (5 perguntas)
  let inicio = pagina * 5;
  let perguntas = quizData.slice(inicio, inicio + 5);

  // cria cada pergunta
  perguntas.forEach((p, i) => {

    let index = inicio + i; // índice real no array total

    const div = document.createElement("div");
    div.classList.add("pergunta");

    // HTML da pergunta + botões
    div.innerHTML = `
      <p>${p.pergunta}</p>
      <div class="botoes">
        <button class="btnVF verdadeiro" data-valor="true">Verdadeiro</button>
        <button class="btnVF falso" data-valor="false">Falso</button>
      </div>
    `;

    let botoes = div.querySelectorAll("button");

    // clique Verdadeiro
    botoes[0].onclick = () => responder(index, true, botoes);

    // clique Falso
    botoes[1].onclick = () => responder(index, false, botoes);

    quizEl.appendChild(div);
  });

  // muda texto do botão final
  btnNext.textContent = pagina === 1 ? "Finalizar" : "Seguinte →";
}



// RESPOSTA DO UTILIZADOR


function responder(index, valor, botoes) {

  // guarda resposta (true ou false)
  respostas[index] = valor;

  // resposta correta da pergunta
  let correta = quizData[index].correta;

  // desativa os botões depois de responder
  botoes.forEach(b => (b.disabled = true));

  botoes.forEach(b => {

    let valorBotao = b.dataset.valor === "true";

    // marca sempre o botão correto a verde
    if (valorBotao === correta) {
      b.classList.add("correta");
    }

    // se o utilizador errou, marca o botão escolhido a vermelho
    if (valorBotao === valor && valor !== correta) {
      b.classList.add("errada");
    }
  });
}



// BOTÃO SEGUINTE / FINALIZAR


btnNext.onclick = () => {

  let inicio = pagina * 5;
  let fim = inicio + 5;

  // verifica se todas as perguntas da página foram respondidas
  let todasRespondidas = true;

  for (let i = inicio; i < fim; i++) {
    if (respostas[i] === undefined) {
      todasRespondidas = false;
      break;
    }
  }

  // se faltar resposta, mostra erro
  if (!todasRespondidas) {
    erroEl.textContent = "Responde a todas as perguntas!";
    return;
  }

  erroEl.textContent = "";

  // muda de página ou mostra resultado final
  if (pagina === 0) {
    pagina = 1;
    mostrarPagina();
  } else {
    mostrarResultado();
  }
};



// RESULTADO FINAL


function mostrarResultado() {

  quizEl.innerHTML = "";
  btnNext.style.display = "none";

  let certas = 0;

  // conta respostas corretas
  quizData.forEach((p, i) => {
    if (respostas[i] === p.correta) certas++;
  });

  let erradas = quizData.length - certas;

  // mostra resultado final
  resultadoEl.innerHTML = `
    <div class="resultado-header">
      <img src="/img/icones/festa.png" class="icone-resultado">
      <div>
        <h2>Parabéns concluíste o verdadeiro e falso!</h2>
      </div>
    </div>

    <div class="resultado-box">
      <p><strong>Certas:</strong> ${certas}</p>
      <p><strong>Erradas:</strong> ${erradas}</p>
      <p><strong>Pontuação:</strong> ${certas}/${quizData.length}</p>
    </div>
  `;
}



// INÍCIO


mostrarPagina();