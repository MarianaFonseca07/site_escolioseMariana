/* LISTA ONDE VÃO SER GUARDADAS AS CARTAS DO NÍVEL ATUAL */
let cartas = [];

/* GUARDA A PRIMEIRA CARTA VIRADA */
let primeiraCarta = null;

/* GUARDA A SEGUNDA CARTA VIRADA */
let segundaCarta = null;

/* BLOQUEIA O JOGO PARA NÃO VIRAR MAIS CARTAS ENQUANTO ESTÁ A VERIFICAR UM PAR */
let bloquear = false;

/* CONTA O NÚMERO DE TENTATIVAS (cada 2 cartas viradas = 1 tentativa) */
let tentativas = 0;

/* CONTA OS PARES ENCONTRADOS */
let pares = 0;

/* CONTADOR DO TEMPO EM SEGUNDOS */
let tempo = 0;

/* GUARDA O INTERVALO DO TIMER */
let timer = null;

/* INDICA SE O JOGO JÁ COMEÇOU OU NÃO */
let jogoIniciado = false;



/* BOTÃO COMEÇAR JOGO */


/* quando clicas no botão "Começar jogo" */
document.getElementById("btnComecar").addEventListener("click", () => {

  /* evita iniciar o jogo várias vezes */
  if (jogoIniciado) return;

  /* marca o jogo como iniciado */
  jogoIniciado = true;

  /* limpa mensagens antigas */
  document.getElementById("mensagem").innerHTML = "";

  /* inicia o cronómetro */
  timer = setInterval(() => {

    /* aumenta o tempo 1 segundo a cada segundo */
    tempo++;

    /* mostra o tempo no HTML */
    document.getElementById("tempo").innerHTML = tempo;

  }, 1000);
});



/* FUNÇÃO PARA INICIAR NÍVEL */


function iniciarNivel(nivel) {

  /* para o timer se já estiver a correr */
  clearInterval(timer);

  /* reinicia todas as variáveis do jogo */
  tempo = 0;
  tentativas = 0;
  pares = 0;
  jogoIniciado = false;
  primeiraCarta = null;
  segundaCarta = null;

  /* atualiza valores no HTML */
  document.getElementById("tempo").innerHTML = 0;
  document.getElementById("tentativas").innerHTML = 0;
  document.getElementById("mensagem").innerHTML = "";

  /* vai buscar as cartas do nível escolhido */
  cartas = [...niveis[nivel]];

  /* baralha as cartas (ordem aleatória) */
  cartas.sort(() => Math.random() - 0.5);

  /* pega no container do jogo */
  const jogo = document.getElementById("jogo");

  /* limpa o tabuleiro */
  jogo.innerHTML = "";

  /* define número de colunas do grid */
  let colunas = 4;

  /* se tiver poucas cartas, usa 3 colunas */
  if (cartas.length <= 6) colunas = 3;

  /* aplica o layout ao grid */
  jogo.style.gridTemplateColumns = `repeat(${colunas}, 150px)`;

  /* cria cada carta na página */
  cartas.forEach((carta) => {

    /* cria o elemento HTML da carta */
    const div = document.createElement("div");

    /* adiciona classes base da carta */
    div.classList.add("carta", "fechada");

    /* guarda o id da carta (para comparar pares) */
    div.dataset.id = carta.id;

    /* se tiver texto, guarda no dataset */
    if (carta.texto) div.dataset.texto = carta.texto;

    /* se tiver imagem, guarda no dataset */
    if (carta.imagem) div.dataset.imagem = carta.imagem;

    /* estado inicial da carta (fechada) */
    div.innerHTML = "?";

    /* adiciona evento de clique para virar carta */
    div.addEventListener("click", virarCarta);

    /* adiciona carta ao tabuleiro */
    jogo.appendChild(div);
  });
}


/* FUNÇÃO VIRAR CARTA */


function virarCarta() {

  /* se o jogo ainda não começou */
  if (!jogoIniciado) {

    /* mostra aviso ao utilizador */
    document.getElementById("mensagem").innerHTML =
      "⚠ Para jogar clica em começar jogo";

    document.getElementById("mensagem").style.color = "red";

    return;
  }

  /* limpa mensagem quando já começou o jogo */
  document.getElementById("mensagem").innerHTML = "";

  /* se estiver bloqueado (a comparar cartas), não deixa clicar */
  if (bloquear) return;

  /* se a carta já está aberta, não faz nada */
  if (this.classList.contains("aberta")) return;

  /* abre a carta visualmente */
  this.classList.remove("fechada");
  this.classList.add("aberta");

  /* se a carta tem imagem */
  if (this.dataset.imagem) {

    /* mostra imagem + texto */
    this.innerHTML = `
      <div class="conteudo-carta">
        <img src="${this.dataset.imagem}">
        <p>${this.dataset.texto || ""}</p>
      </div>
    `;

  } else {

    /* se não tiver imagem, mostra só texto */
    this.innerHTML = `<p>${this.dataset.texto}</p>`;
  }

  /* se ainda não há primeira carta */
  if (!primeiraCarta) {

    /* esta é a primeira carta escolhida */
    primeiraCarta = this;
    return;
  }

  /* esta é a segunda carta */
  segundaCarta = this;

  /* bloqueia o jogo enquanto compara cartas */
  bloquear = true;

  /* aumenta número de tentativas */
  tentativas++;

  /* atualiza no HTML */
  document.getElementById("tentativas").innerHTML = tentativas;

  /* se as cartas são iguais (par correto) */
  if (primeiraCarta.dataset.id === segundaCarta.dataset.id) {

    /* marca como par correto */
    primeiraCarta.classList.add("certa");
    segundaCarta.classList.add("certa");

    /* limpa seleção */
    primeiraCarta = null;
    segundaCarta = null;

    /* desbloqueia jogo */
    bloquear = false;

    /* aumenta contador de pares */
    pares++;

    /* se encontrou todos os pares */
    if (pares === cartas.length / 2) {

      /* para o timer */
      clearInterval(timer);

      /* mostra mensagem final */
      document.getElementById("mensagem").style.color = "green";
      document.getElementById("mensagem").innerHTML =
        `🎉 Parabéns! Terminaste em ${tempo}s com ${tentativas} tentativas!`;
    }

  } else {

    /* se não forem iguais, espera um pouco antes de virar novamente */
    setTimeout(() => {

      /* volta a esconder as cartas */
      primeiraCarta.innerHTML = "?";
      segundaCarta.innerHTML = "?";

      /* remove estado aberto */
      primeiraCarta.classList.remove("aberta");
      segundaCarta.classList.remove("aberta");

      /* volta ao estado fechado */
      primeiraCarta.classList.add("fechada");
      segundaCarta.classList.add("fechada");

      /* limpa seleção */
      primeiraCarta = null;
      segundaCarta = null;

      /* desbloqueia jogo */
      bloquear = false;

    }, 1200);
  }
}