

function mostrarImpacto(id, botao) {

  // seleciona TODOS os blocos de impacto (muscular, nervoso, etc.)
  let impactos = document.querySelectorAll(".impacto-conteudo");

  // percorre cada bloco e esconde-o
  impactos.forEach((div) => {
    div.style.display = "none"; // esconde todos os impactos
  });

  // vai buscar o bloco correspondente ao botão clicado
  let conteudo = document.getElementById(id);

  // se esse bloco existir na página, mostra-o
  if (conteudo) {
    conteudo.style.display = "block";
  }

  // vai buscar todos os botões da secção impactos
  let botoes = document.querySelectorAll(".botoes-impactos button");

  // remove a classe "ativo" de todos os botões
  botoes.forEach((btn) => {
    btn.classList.remove("ativo");
  });

  // adiciona a classe "ativo" apenas ao botão clicado
  botao.classList.add("ativo");
}


/* Estas variáveis controlam o sistema de páginas */

// página atual que está a ser mostrada
let paginaAtual = 1;

// número de cartões que aparecem por página
const porPagina = 3;

// tipo de filtro ativo (todos, cirurgia, colete, etc.)
let filtroAtual = "todos";


/* FILTRAR TESTEMUNHOS */
function filtrar(tipo, botao) {

  // guarda o tipo de filtro escolhido
  filtroAtual = tipo;

  // sempre que muda o filtro, volta à página 1
  paginaAtual = 1;

  // remove o destaque de todos os botões de filtro
  document.querySelectorAll(".filtros button").forEach((btn) => {
    btn.classList.remove("ativo");
  });

  // adiciona destaque ao botão clicado
  if (botao) {
    botao.classList.add("ativo");
  }

  // atualiza a lista começando na página 1
  mostrarPagina(1);
}


/* OBTER CARDS FILTRADOS */
function getCardsFiltrados() {

  // seleciona todos os cartões da página
  let cards = document.querySelectorAll(".card");

  // transforma NodeList em Array para poder usar filter()
  return Array.from(cards).filter((card) => {

    // lê o tipo do cartão (ex: cirurgia, fisioterapia)
    let tipo = card.getAttribute("data-tipo") || "";

    // se o filtro for "todos", mostra tudo
    if (filtroAtual === "todos") {
      return true;
    }

    // caso contrário, mostra apenas os que incluem o filtro
    return tipo.includes(filtroAtual);
  });
}


/*  Controla quais cartões aparecem no ecrã */
function mostrarPagina(pagina) {

  // todos os cards existentes na página
  let cards = document.querySelectorAll(".card");

  // cards já filtrados pelo tipo
  let filtrados = getCardsFiltrados();

  // atualiza a página atual
  paginaAtual = pagina;

  // primeiro: esconder TODOS os cards
  cards.forEach((c) => {
    c.style.display = "none";
  });

  // calcular onde começa e acaba a página atual
  let inicio = (pagina - 1) * porPagina;
  let fim = inicio + porPagina;

  // mostrar apenas os cards da página atual
  for (let i = inicio; i < fim && i < filtrados.length; i++) {
    filtrados[i].style.display = "block";
  }

  // atualizar botões da paginação
  atualizarPaginacao(filtrados.length);
}


/*  ATUALIZAR BOTÕES DA PAGINAÇÃO
   Controla:
   - quantas páginas existem
   - quais botões aparecem
   - qual página está ativa */
function atualizarPaginacao(total) {

  // calcula o número total de páginas
  let totalPaginas = Math.ceil(total / porPagina);

  // área da paginação
  let paginacao = document.querySelector(".paginacao");

  // todos os botões da paginação
  let botoes = document.querySelectorAll(".paginacao button");

  // se só existir 1 página, não mostra paginação
  if (totalPaginas <= 1) {
    paginacao.style.display = "none";
    return;
  }

  // caso contrário mostra paginação
  paginacao.style.display = "block";

  // botão anterior (<)
  let btnAnterior = botoes[0];

  // botão seguinte (>)
  let btnProxima = botoes[botoes.length - 1];

  // esconder botão anterior na primeira página
  if (paginaAtual === 1) {
    btnAnterior.style.display = "none";
  } else {
    btnAnterior.style.display = "inline-block";
  }

  // esconder botão próximo na última página
  if (paginaAtual === totalPaginas) {
    btnProxima.style.display = "none";
  } else {
    btnProxima.style.display = "inline-block";
  }

  // percorrer botões numéricos (1,2,3,4...)
  for (let i = 1; i < botoes.length - 1; i++) {

    let btn = botoes[i];

    // número do botão
    let num = parseInt(btn.textContent);

    // esconder páginas que não existem
    if (num > totalPaginas) {
      btn.style.display = "none";
    } else {
      btn.style.display = "inline-block";
    }

    // remover destaque
    btn.classList.remove("ativo-pagina");

    // destacar página atual
    if (num === paginaAtual) {
      btn.classList.add("ativo-pagina");
    }
  }
}


/* IR PARA A PRÓXIMA PÁGINA */
function proximaPagina() {

  // total de cards filtrados
  let total = getCardsFiltrados().length;

  // total de páginas
  let totalPaginas = Math.ceil(total / porPagina);

  // só avança se não estiver na última página
  if (paginaAtual < totalPaginas) {
    mostrarPagina(paginaAtual + 1);
  }
}


/* VOLTAR PARA A PÁGINA ANTERIOR */
function paginaAnterior() {

  // só recua se não estiver na primeira página
  if (paginaAtual > 1) {
    mostrarPagina(paginaAtual - 1);
  }
}


/* INICIALIZAÇÃO DA PÁGINA
   Executa quando o site carrega */
window.onload = () => {

  // mostra logo a primeira página de testemunhos
  mostrarPagina(1);
};