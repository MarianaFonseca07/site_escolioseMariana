// ESTADO DO JOGO

// tempo do jogo
let tempo = 0;
let intervalo;

// estado geral
let jogoIniciado = false;
let nivelAtual = 0;

// controla quais níveis estão desbloqueados
let niveisDesbloqueados = [true, false, false, false, false];

// COMEÇAR JOGO

function comecarJogo() {
  // evita iniciar várias vezes
  if (jogoIniciado) return;

  jogoIniciado = true;

  ativarInputs(); // ativa inputs da grelha

  clearInterval(intervalo); // limpa timer anterior

  tempo = 0;
  document.getElementById("tempo").innerText = "Tempo: 0s";

  // limpa mensagens
  document.getElementById("mensagem-jogo").innerText = "";
  document.getElementById("mensagem-nivel-concluido").innerText = "";

  // inicia cronómetro
  intervalo = setInterval(() => {
    tempo++;
    document.getElementById("tempo").innerText = "Tempo: " + tempo + "s";
  }, 1000);
}

// REINICIAR JOGO
function reiniciarJogo() {
  clearInterval(intervalo);

  tempo = 0;
  jogoIniciado = false;
  nivelAtual = 0;

  document.getElementById("tempo").innerText = "Tempo: 0s";

  // reset níveis desbloqueados
  niveisDesbloqueados = [true, false, false, false, false];

  // remove classes visuais dos níveis
  document.querySelectorAll(".nivel").forEach((n) => {
    n.classList.remove("concluido");
  });

  atualizarTimeline();
  carregarNivel(0);

  document.getElementById("mensagem-jogo").innerText = "";
  document.getElementById("mensagem-nivel-concluido").innerText = "";
}

// ATUALIZAR TIMELINE (UI DOS NÍVEIS)
function atualizarTimeline() {
  let niveisUI = document.querySelectorAll(".nivel");

  niveisUI.forEach((el, i) => {
    // nível ativo (atual)
    el.classList.toggle("ativo", i === nivelAtual);

    // bloqueado / desbloqueado
    if (niveisDesbloqueados[i]) {
      el.style.opacity = "1";
      el.style.cursor = "pointer";
    } else {
      el.style.opacity = "0.5";
      el.style.cursor = "not-allowed";
    }
  });
}

//CLIQUE NOS NÍVEIS

function ativarCliquesNiveis() {
  document.querySelectorAll(".nivel").forEach((nivelUI, index) => {
    nivelUI.onclick = () => {
      // bloqueado
      if (!niveisDesbloqueados[index]) {
        document.getElementById("mensagem-jogo").innerText =
          "⚠ Para jogar, clica em COMEÇAR";
        return;
      }

      clearInterval(intervalo);
      jogoIniciado = false;

      nivelAtual = index;

      atualizarTimeline();
      carregarNivel(index);

      document.getElementById("mensagem-jogo").innerText = "";
      document.getElementById("mensagem-nivel-concluido").innerText = "";
    };
  });
}

//CARREGAR NÍVEL

function carregarNivel(nivel) {
  let dados = niveis[nivel];

  document.getElementById("titulo-nivel").innerText = dados.titulo;

  let crossword = document.getElementById("crossword");
  crossword.innerHTML = "";

  // calcular tamanho da grelha

  let linhas = 0;
  let colunas = 0;

  dados.horizontais.forEach((p) => {
    linhas = Math.max(linhas, p.linha + 1);
    colunas = Math.max(colunas, p.coluna + p.palavra.length);
  });

  dados.verticais.forEach((p) => {
    linhas = Math.max(linhas, p.linha + p.palavra.length);
    colunas = Math.max(colunas, p.coluna + 1);
  });

  linhas += 2;
  colunas += 2;

  crossword.style.gridTemplateColumns = `repeat(${colunas}, 55px)`;

  // criar matriz vazia

  let matriz = Array.from({ length: linhas }, () => Array(colunas).fill(null));

  //preencher horizontais

  dados.horizontais.forEach((p) => {
    for (let i = 0; i < p.palavra.length; i++) {
      matriz[p.linha][p.coluna + i] = {
        letra: p.palavra[i],
        numero: i === 0 ? p.numero : "",
      };
    }
  });

  //preencher verticais

  dados.verticais.forEach((p) => {
    for (let i = 0; i < p.palavra.length; i++) {
      matriz[p.linha + i][p.coluna] = {
        letra: p.palavra[i],
        numero: i === 0 ? p.numero : "",
      };
    }
  });

  // criar grelha visual

  for (let i = 0; i < linhas; i++) {
    for (let j = 0; j < colunas; j++) {
      if (!matriz[i][j]) {
        let vazio = document.createElement("div");
        vazio.classList.add("vazia");
        crossword.appendChild(vazio);
        continue;
      }

      let celula = document.createElement("div");
      celula.classList.add("celula");

      // número da palavra
      if (matriz[i][j].numero) {
        let numero = document.createElement("span");
        numero.classList.add("numero");
        numero.innerText = matriz[i][j].numero;
        celula.appendChild(numero);
      }

      // input letra
      let input = document.createElement("input");
      input.maxLength = 1;
      input.dataset.letra = matriz[i][j].letra;

      celula.appendChild(input);
      crossword.appendChild(celula);
    }
  }

  mostrarDefinicoes(dados);
}

// MOSTRAR DEFINIÇÕES

function mostrarDefinicoes(dados) {
  document.getElementById("horizontais").innerHTML = dados.horizontais
    .map((p) => `<p><strong>${p.numero}.</strong> ${p.dica}</p>`)
    .join("");

  document.getElementById("verticais").innerHTML = dados.verticais
    .map((p) => `<p><strong>${p.numero}.</strong> ${p.dica}</p>`)
    .join("");
}

// ATIVAR INPUTS
function ativarInputs() {
  document.querySelectorAll("input").forEach((i) => (i.disabled = false));
}

//VERIFICAR RESPOSTAS

function verificarRespostas() {
  let msg = document.getElementById("mensagem-jogo");
  let msgNivel = document.getElementById("mensagem-nivel-concluido");

  if (!jogoIniciado) {
    msg.innerText = "⚠ Para jogar, clica em COMEÇAR";
    return;
  }

  let inputs = document.querySelectorAll("input");
  let tudoCerto = true;

  //validar respostas

  inputs.forEach((input) => {
    if (!input.dataset.letra) return;

    if (input.value.toUpperCase() === input.dataset.letra) {
      input.parentElement.classList.add("correta");
      input.parentElement.classList.remove("errada");
    } else {
      input.parentElement.classList.add("errada");
      input.parentElement.classList.remove("correta");
      tudoCerto = false;
    }
  });

  // nível concluído

  if (tudoCerto) {
    clearInterval(intervalo);
    jogoIniciado = false;

    document.querySelectorAll(".nivel")[nivelAtual].classList.add("concluido");

    // desbloquear próximo nível
    if (nivelAtual < niveis.length - 1) {
      niveisDesbloqueados[nivelAtual + 1] = true;
      atualizarTimeline();

      msgNivel.innerText = "🎉 Nível concluído! Próximo desbloqueado.";
    } else {
      msgNivel.innerText = "🏆 Terminaste o jogo em " + tempo + " segundos!";
    }
  }
}

//INÍCIO

carregarNivel(0);
atualizarTimeline();
ativarCliquesNiveis();
