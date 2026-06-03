
let tempo = 0;
let intervalo;
let nivelAtual = 0;
let palavrasEncontradas = [];
let palavraAtual = "";
let selecionando = false;
let letrasSelecionadas = [];
let jogoIniciado = false;

//NÍVEIS DESBLOQUEADOS
let niveisDesbloqueados = [true, false, false, false, false];

// FUNÇÃO: COMEÇAR JOGO
function comecarJogo() {
  if (jogoIniciado) return;

  jogoIniciado = true;

  clearInterval(intervalo);

  tempo = 0;
  document.getElementById("tempo").innerText = "Tempo: 0s";

  let msg = document.getElementById("mensagem-jogo");
  msg.className = "info";
  msg.innerText = "";

  intervalo = setInterval(() => {
    tempo++;
    document.getElementById("tempo").innerText = "Tempo: " + tempo + "s";
  }, 1000);
}

// FUNÇÃO: REINICIAR JOGO
function reiniciarJogo() {
  clearInterval(intervalo);

  tempo = 0;
  jogoIniciado = false;

  document.getElementById("tempo").innerText = "Tempo: 0s";

  limparSelecao();
  carregarNivel(nivelAtual);

  let msg = document.getElementById("mensagem-jogo");
  msg.className = "erro";
  msg.innerText = "⚠ Para jogar, clica em COMEÇAR";
}

// FUNÇÃO: ATUALIZAR TIMELINE
function atualizarTimeline() {
  let niveisUI = document.querySelectorAll(".nivel");

  niveisUI.forEach((el, i) => {
    el.classList.remove("ativo");

    if (i === nivelAtual) el.classList.add("ativo");

    if (niveisDesbloqueados[i]) {
      el.style.opacity = "1";
      el.style.cursor = "pointer";
    } else {
      el.style.opacity = "0.5";
      el.style.cursor = "not-allowed";
    }
  });
}

// FUNÇÃO: ATIVAR CLIQUES NOS NÍVEIS
function ativarCliquesNiveis() {
  let niveisUI = document.querySelectorAll(".nivel");

  niveisUI.forEach((nivelUI) => {
    nivelUI.addEventListener("click", () => {
      let index = Number(nivelUI.dataset.nivel);

      if (!niveisDesbloqueados[index]) {
        let msg = document.getElementById("mensagem-jogo");
        msg.className = "erro";
        msg.innerText = "⚠ Para jogar, clica em COMEÇAR";
        return;
      }

      nivelAtual = index;

      limparSelecao();
      atualizarTimeline();
      carregarNivel(nivelAtual);

      // NÃO mostrar mensagem aqui
    });
  });
}

// FUNÇÃO: CARREGAR NÍVEL
function carregarNivel(n) {
  // NÃO reiniciar tempo aqui!
  // (Isto era o que estava a estragar tudo)

  palavraAtual = "";
  palavrasEncontradas = [];

  let nivel = niveis[n];

  let maiorPalavra = Math.max(...nivel.palavras.map((p) => p.length));
  let tamanho = Math.max(nivel.tamanho, maiorPalavra);

  let grid = document.getElementById("grid");
  grid.innerHTML = "";
  grid.style.gridTemplateColumns = `repeat(${tamanho}, 45px)`;

  let letras = [];
  for (let i = 0; i < tamanho; i++) {
    letras[i] = [];
    for (let j = 0; j < tamanho; j++) letras[i][j] = "";
  }

  nivel.palavras.forEach((palavra) => {
    let colocado = false;

    while (!colocado) {
      let linha = Math.floor(Math.random() * tamanho);
      let col = Math.floor(Math.random() * tamanho);

      if (col + palavra.length > tamanho) continue;

      let pode = true;

      for (let i = 0; i < palavra.length; i++) {
        if (letras[linha][col + i] !== "") pode = false;
      }

      if (pode) {
        for (let i = 0; i < palavra.length; i++) {
          letras[linha][col + i] = palavra[i];
        }
        colocado = true;
      }
    }
  });

  for (let i = 0; i < tamanho; i++) {
    for (let j = 0; j < tamanho; j++) {
      if (letras[i][j] === "") {
        letras[i][j] = String.fromCharCode(65 + Math.floor(Math.random() * 26));
      }

      let div = document.createElement("div");
      div.classList.add("celula");
      div.innerText = letras[i][j];

      div.addEventListener("mousedown", () => {
        if (!jogoIniciado) {
          let msg = document.getElementById("mensagem-jogo");
          msg.className = "erro";
          msg.innerText = "⚠ Para jogar, clica em COMEÇAR";
          return;
        }

        let msg = document.getElementById("mensagem-jogo");
        msg.className = "info";
        msg.innerText = "";

        limparSelecao();
        selecionando = true;
        selecionarLetra(div);
      });

      div.addEventListener("mouseover", () => {
        if (!jogoIniciado) return;
        if (selecionando) selecionarLetra(div);
      });

      grid.appendChild(div);
    }
  }

  mostrarPalavras(nivel.palavras);
}

// FUNÇÃO: MOSTRAR PALAVRAS
function mostrarPalavras(lista) {
  let container = document.getElementById("palavras");
  container.innerHTML = "";

  lista.forEach((palavra) => {
    let p = document.createElement("p");
    p.innerText = palavra;
    container.appendChild(p);
  });
}

// FUNÇÃO: SELECIONAR LETRA

function selecionarLetra(div) {
  if (!div.classList.contains("selecionada")) {
    div.classList.add("selecionada");
    palavraAtual += div.innerText;
    letrasSelecionadas.push(div);
  }
}

// FUNÇÃO: LIMPAR SELEÇÃO

function limparSelecao() {
  palavraAtual = "";

  letrasSelecionadas.forEach((l) => {
    if (!l.classList.contains("encontrada")) {
      l.classList.remove("selecionada");
    }
  });

  letrasSelecionadas = [];
}

// FUNÇÃO: VERIFICAR PALAVRA
function verificarPalavra() {
  let nivel = niveis[nivelAtual];

  let invertida = palavraAtual.split("").reverse().join("");
  let palavraFinal = null;

  // Verificar se a palavra está correta (direta ou invertida)
  if (nivel.palavras.includes(palavraAtual)) {
    palavraFinal = palavraAtual;
  } else if (nivel.palavras.includes(invertida)) {
    palavraFinal = invertida;
  }

  // Se encontrou palavra válida
  if (palavraFinal && !palavrasEncontradas.includes(palavraFinal)) {
    palavrasEncontradas.push(palavraFinal);

    // marcar letras como encontradas
    letrasSelecionadas.forEach((l) => {
      l.classList.add("encontrada");
    });

    // marcar palavra na lista
    document.querySelectorAll("#palavras p").forEach((p) => {
      if (p.innerText === palavraFinal) {
        p.style.color = "green";
        p.style.textDecoration = "line-through";
      }
    });

    // VERIFICAR SE COMPLETOU O NÍVEL
    if (palavrasEncontradas.length === nivel.palavras.length) {
      document
        .querySelectorAll(".nivel")[nivelAtual]
        .classList.add("concluido");

      clearInterval(intervalo);
      jogoIniciado = false;

      let msg = document.getElementById("mensagem-jogo");

      // se ainda há níveis
      if (nivelAtual < niveis.length - 1) {
        niveisDesbloqueados[nivelAtual + 1] = true;

        atualizarTimeline();

        msg.className = "info";
        msg.innerText =
          "🎉 Nível concluído! Agora podes clicar no próximo nível.";
      } else {
        msg.className = "info";
        msg.innerText =
          "🏆 Parabéns! Terminaste o jogo em " + tempo + " segundos!";
      }
    }
  }

  // se palavra estiver errada, limpa seleção visual
  else {
    letrasSelecionadas.forEach((l) => {
      l.classList.remove("selecionada");
    });
  }

  // reset da palavra atual
  palavraAtual = "";
  letrasSelecionadas = [];
}

// FUNÇÃO: EVENTO: SOLTAR O RATO

document.addEventListener("mouseup", () => {
  if (selecionando) {
    selecionando = false;
    verificarPalavra();
  }
});

// FUNÇÃO: INICIALIZAÇÃO DO JOGO

document.addEventListener("DOMContentLoaded", () => {
  carregarNivel(0);
  atualizarTimeline();
  ativarCliquesNiveis();

  let msg = document.getElementById("mensagem-jogo");
  msg.className = "erro";
  msg.innerText = "⚠ Para jogar, clica em COMEÇAR";
});
