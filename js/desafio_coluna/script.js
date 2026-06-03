/* ESTADO DO JOGO */

// Número de dias do plano escolhido
let totalDias = 0;

// Lista dos desafios do plano atual
let desafiosAtuais = [];

// Guarda os dias já concluídos
let diasCompletos = new Set();

// Dia atualmente selecionado
let diaSelecionado = null;

// Número de dias seguidos concluídos
let sequenciaAtual = 0;

// Pontuação do jogador
let pontos = 0;

// ELEMENTOS HTML

// Cartão do desafio
const tituloDia = document.getElementById("tituloDia");
const descricaoDia = document.getElementById("descricaoDia");
const faseDia = document.getElementById("faseDia");
const btnConcluir = document.getElementById("btnConcluir");
const mensagem = document.getElementById("mensagem");

// Estatísticas
const diasCompletosSpan = document.getElementById("diasCompletos");
const totalDiasSpan = document.getElementById("totalDias");
const sequenciaSpan = document.getElementById("sequencia");
const pontosSpan = document.getElementById("pontos");
const progressBar = document.getElementById("progressBar");

// Medalhas
const medalhasEls = document.querySelectorAll(".medalha");

// Modal
const modal = document.getElementById("modalConcluido");
const curiosidadeModal = document.getElementById("curiosidadeDesbloqueada");

const btnContinuar = document.getElementById("btnContinuar");

// Botões dos planos
const btnRepetirCobra = document.getElementById("btnRepetirCobra");

const btnAvancarCobra = document.getElementById("btnAvancarCobra");

const btnCuriosidades = document.getElementById("btnCuriosidades");

// Imagem da cobra
const cobraImg = document.querySelector(".cobra-img");

// FECHAR MODAL

if (btnContinuar) {
  btnContinuar.onclick = function () {
    modal.classList.add("escondido");
  };
}

// GUARDAR PROGRESSO

function guardarProgresso() {
  const dados = {
    totalDias: totalDias,

    diasCompletos: [...diasCompletos],

    sequenciaAtual: sequenciaAtual,

    pontos: pontos,
  };

  localStorage.setItem("colunaJogo", JSON.stringify(dados));
}

/*  CARREGAR PROGRESSO */

function carregarProgresso() {
  const dados = JSON.parse(localStorage.getItem("colunaJogo"));

  // Se não existir nada guardado
  if (!dados) {
    return;
  }

  totalDias = dados.totalDias;

  diasCompletos = new Set(dados.diasCompletos);

  sequenciaAtual = dados.sequenciaAtual;

  pontos = dados.pontos;

  // Carrega apenas os desafios do plano escolhido
  if (totalDias > 0) {
    desafiosAtuais = desafios30.slice(0, totalDias);
  }

  atualizarUI();
  atualizarCuriosidades();
}

/* VERIFICAR SE O PLANO ESTÁ COMPLETO */

function todosDiasDoPlanoConcluidos() {
  // Nenhum plano escolhido
  if (totalDias === 0) {
    return false;
  }

  // Verifica todos os dias do plano
  for (let dia = 1; dia <= totalDias; dia++) {
    if (!diasCompletos.has(dia)) {
      return false;
    }
  }

  return true;
}

/*  ATUALIZAR IMAGEM DA COBRA */

function atualizarCobra() {
  // Plano de 7 dias
  if (totalDias === 7) {
    cobraImg.src = "/img/cobra.png";
    cobraImg.useMap = "#mapaCobra";
  }

  // Plano de 15 dias
  else if (totalDias === 15) {
    cobraImg.src = "/img/cobra_15dias.png";
    cobraImg.useMap = "#mapaCobra15";
  }

  // Plano de 30 dias
  else if (totalDias === 30) {
    cobraImg.src = "/img/cobra_30dias.png";
    cobraImg.useMap = "#mapaCobra30";
  }

  // Nenhum plano selecionado
  else {
    cobraImg.src = "/img/cobra.png";

    cobraImg.removeAttribute("usemap");
  }

  // Volta a ativar os eventos do mapa
  ligarEventosMapa();
}

/*  LIGAR EVENTOS AOS SEGMENTOS DA COBRA */

function ligarEventosMapa() {
  const areas = document.querySelectorAll("area");

  if (!areas.length) {
    return;
  }

  // Remove eventos antigos
  areas.forEach(function (area) {
    const clone = area.cloneNode(true);

    area.parentNode.replaceChild(clone, area);
  });

  // Adiciona novos eventos
  document.querySelectorAll("area").forEach(function (area) {
    area.addEventListener("click", function (e) {
      e.preventDefault();

      const id = area.id;

      const dia = parseInt(
        id
          .replace("dia", "")
          .replace("_7", "")
          .replace("_15", "")
          .replace("_30", ""),
      );

      if (!isNaN(dia)) {
        selecionarDia(dia);
      }
    });
  });
}

/*   ESCOLHER PLANO */

document.querySelectorAll(".btn-plano").forEach(function (btn) {
  btn.addEventListener("click", function () {
    const novoPlano = parseInt(btn.dataset.dias);

    totalDias = novoPlano;

    desafiosAtuais = desafios30.slice(0, totalDias);

    diaSelecionado = null;

    atualizarUI();
    atualizarCuriosidades();
    guardarProgresso();
  });
});

/* SELECIONAR DIA */

function selecionarDia(dia) {
  if (!btnConcluir) {
    return;
  }

  // Verifica se o plano terminou
  if (todosDiasDoPlanoConcluidos()) {
    btnConcluir.disabled = true;

    mensagem.textContent =
      "⚠ Já concluíste este plano. Clica em Repetir para jogar novamente.";

    mensagem.style.color = "red";
    mensagem.style.fontWeight = "bold";

    return;
  }

  // Impede acesso a dias de planos maiores
  if (dia > totalDias) {
    btnConcluir.disabled = true;

    mensagem.textContent = "⚠ Este dia pertence a um plano superior.";

    mensagem.style.color = "red";
    mensagem.style.fontWeight = "bold";

    return;
  }

  diaSelecionado = dia;

  // Procura o desafio correspondente
  const desafio = desafiosAtuais.find(function (d) {
    return d.dia === dia;
  });

  if (!desafio) {
    return;
  }

  // Mostra os dados do desafio
  tituloDia.textContent = "Dia " + dia + " — " + desafio.titulo;

  descricaoDia.textContent = desafio.descricao;

  faseDia.textContent = desafio.fase;

  // Verifica se já foi concluído
  const jaConcluido = diasCompletos.has(dia);

  // Obriga a seguir a ordem correta
  if (dia > 1 && !diasCompletos.has(dia - 1)) {
    btnConcluir.disabled = true;

    mensagem.textContent = "⚠ Conclui primeiro o Dia " + (dia - 1) + ".";

    mensagem.style.color = "red";
    mensagem.style.fontWeight = "bold";

    return;
  }

  // Se já foi concluído
  if (jaConcluido) {
    btnConcluir.disabled = true;

    mensagem.textContent = "Este dia já foi concluído.";

    mensagem.style.color = "red";
    mensagem.style.fontWeight = "bold";

    return;
  }

  // Dia disponível para concluir
  btnConcluir.disabled = false;

  mensagem.textContent = "";

  mensagem.removeAttribute("style");
}
/* CONCLUIR DIA */

if (btnConcluir) {
  btnConcluir.addEventListener("click", function () {
    // Se nenhum dia estiver selecionado
    if (!diaSelecionado) {
      return;
    }

    // Marca o dia como concluído
    diasCompletos.add(diaSelecionado);

    // Adiciona pontos
    pontos += 10;

    // Atualiza a sequência
    if (diasCompletos.has(diaSelecionado - 1)) {
      sequenciaAtual += 1;
    } else {
      sequenciaAtual = 1;
    }

    // Atualiza todos os elementos
    atualizarUI();

    verificarMedalhas();

    atualizarCuriosidades();

    mostrarModalCuriosidade();

    guardarProgresso();

    // Desativa novamente o botão
    btnConcluir.disabled = true;

    mensagem.textContent = "Este dia já foi concluído.";

    mensagem.style.color = "red";

    mensagem.style.fontWeight = "bold";
  });
}

/*   VERIFICAR AÇÕES DO PLANO  */

function verificarAcoesPlano() {
  if (!btnRepetirCobra || !btnAvancarCobra) {
    return;
  }

  // Esconde os botões por defeito
  btnRepetirCobra.classList.add("escondido");

  btnAvancarCobra.classList.add("escondido");

  // Se o plano estiver completo
  if (todosDiasDoPlanoConcluidos()) {
    btnRepetirCobra.classList.remove("escondido");

    btnAvancarCobra.classList.remove("escondido");

    // Define o texto do botão avançar
    if (totalDias === 7) {
      btnAvancarCobra.textContent = "Avançar para 15 dias";
    } else if (totalDias === 15) {
      btnAvancarCobra.textContent = "Avançar para 30 dias";
    } else {
      btnAvancarCobra.classList.add("escondido");
    }
  }
}

/*  REPETIR PLANO */

if (btnRepetirCobra) {
  btnRepetirCobra.addEventListener("click", function () {
    // Plano de 7 dias
    if (totalDias === 7) {
      diasCompletos = new Set();
    }

    // Plano de 15 dias
    else if (totalDias === 15) {
      diasCompletos = new Set([1, 2, 3, 4, 5, 6, 7]);
    }

    // Plano de 30 dias
    else if (totalDias === 30) {
      diasCompletos = new Set(
        [...Array(15).keys()].map(function (x) {
          return x + 1;
        }),
      );
    }

    // Reinicia estatísticas
    sequenciaAtual = 0;

    pontos = 0;

    diaSelecionado = null;

    // Repõe os textos iniciais
    tituloDia.textContent = "Escolhe um dia";

    descricaoDia.textContent =
      "Clica num segmento da cobra para veres o desafio.";

    faseDia.textContent = "";

    mensagem.textContent = "";

    atualizarUI();

    atualizarCuriosidades();

    guardarProgresso();
  });
}

/* AVANÇAR PARA O PRÓXIMO PLANO */

if (btnAvancarCobra) {
  btnAvancarCobra.addEventListener("click", function () {
    // Avançar de 7 para 15 dias
    if (totalDias === 7) {
      totalDias = 15;

      diasCompletos = new Set([1, 2, 3, 4, 5, 6, 7]);

      desafiosAtuais = desafios30.slice(0, totalDias);

      diaSelecionado = 8;

      selecionarDia(8);
    }

    // Avançar de 15 para 30 dias
    else if (totalDias === 15) {
      totalDias = 30;

      diasCompletos = new Set(
        [...Array(15).keys()].map(function (x) {
          return x + 1;
        }),
      );

      desafiosAtuais = desafios30.slice(0, totalDias);

      diaSelecionado = 16;

      selecionarDia(16);
    }

    atualizarUI();

    atualizarCuriosidades();

    guardarProgresso();
  });
}

/*  ATUALIZAR INTERFACE */

function atualizarUI() {
  // Atualiza imagem da cobra
  atualizarCobra();

  // Mostra o total de dias
  if (totalDiasSpan) {
    totalDiasSpan.textContent = totalDias;
  }

  // Conta apenas os dias do plano atual
  const concluidosNoPlano = [...diasCompletos].filter(function (dia) {
    return dia <= totalDias;
  }).length;

  // Atualiza dias completos
  if (diasCompletosSpan) {
    diasCompletosSpan.textContent = concluidosNoPlano;
  }

  // Atualiza sequência
  if (sequenciaSpan) {
    sequenciaSpan.textContent = sequenciaAtual;
  }

  // Atualiza pontos
  if (pontosSpan) {
    pontosSpan.textContent = pontos;
  }

  // Calcula a percentagem
  let progresso = 0;

  if (totalDias > 0) {
    progresso = (concluidosNoPlano / totalDias) * 100;
  }

  // Atualiza barra de progresso
  if (progressBar) {
    progressBar.style.width = progresso + "%";
  }

  // Mostra ou esconde os botões
  verificarAcoesPlano();

  // Se nenhum dia estiver selecionado
  if (!diaSelecionado) {
    tituloDia.textContent = "Escolhe um dia";

    descricaoDia.textContent =
      "Clica num segmento da cobra para veres o desafio.";

    faseDia.textContent = "";

    mensagem.textContent = "";
  }
}
/*  VERIFICAR MEDALHAS */

function verificarMedalhas() {
  medalhasEls.forEach(function (medalha) {
    const meta = parseInt(medalha.dataset.meta);

    // Desbloqueia se a meta foi atingida
    if (sequenciaAtual >= meta) {
      medalha.classList.add("desbloqueada");
    }

    // Bloqueia novamente se a meta não foi atingida
    else {
      medalha.classList.remove("desbloqueada");
    }
  });
}

/*  ATUALIZAR CURIOSIDADES */

function atualizarCuriosidades() {
  const lista = document.getElementById("listaCuriosidades");

  const contador = document.getElementById("contadorCuriosidades");

  // Verifica se os elementos existem
  if (!lista || !contador) {
    return;
  }

  // Limpa a lista antes de recriar
  lista.innerHTML = "";

  // Quantas curiosidades foram desbloqueadas
  const desbloqueadas = diasCompletos.size;

  // Total de curiosidades existentes
  const total = curiosidades.length;

  // Quantas faltam desbloquear
  const faltam = Math.max(total - desbloqueadas, 0);

  // Atualiza o texto do contador
  contador.textContent =
    "Curiosidades desbloqueadas: " +
    desbloqueadas +
    "/" +
    total +
    " — Faltam " +
    faltam;

  contador.classList.remove("escondido");

  // Define quantas curiosidades mostrar
  const nivel = Math.min(desbloqueadas, total);

  // Cria os itens da lista
  for (let i = 0; i < nivel; i++) {
    const li = document.createElement("li");

    li.textContent = curiosidades[i];

    // Pequeno atraso para animação
    li.style.animationDelay = i * 0.1 + "s";

    lista.appendChild(li);
  }
}

/*  MOSTRAR MODAL DE CURIOSIDADE */

function mostrarModalCuriosidade() {
  // Verifica se os elementos existem
  if (!curiosidadeModal || !modal) {
    return;
  }

  // Descobre qual curiosidade mostrar
  const indice = Math.min(diasCompletos.size - 1, curiosidades.length - 1);

  curiosidadeModal.textContent =
    curiosidades[indice] || "Nova curiosidade desbloqueada!";

  // Mostra o modal
  modal.classList.remove("escondido");
}

/*  BOTÃO VER CURIOSIDADES */

if (btnCuriosidades) {
  btnCuriosidades.addEventListener("click", function () {
    const lista = document.getElementById("listaCuriosidades");

    const contador = document.getElementById("contadorCuriosidades");

    if (!lista || !contador) {
      return;
    }

    // Mostra ou esconde a lista
    lista.classList.toggle("escondido");

    // Mostra ou esconde o contador
    contador.classList.toggle("escondido");
  });
}

/* INICIAR O JOGO */

// Carrega o progresso guardado
carregarProgresso();

// Atualiza medalhas já conquistadas
verificarMedalhas();

// Atualiza curiosidades desbloqueadas
atualizarCuriosidades();

// Atualiza interface geral
atualizarUI();
