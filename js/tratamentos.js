function mostrar(id, event) {

  // Vai buscar todos os blocos de conteúdo dos tratamentos
  // (ex: fisioterapia, cirurgia, colete, etc.)
  const conteudos = document.querySelectorAll(".conteudo-tratamentos");

  // Esconde TODOS os conteúdos primeiro
  // Isto garante que só um conteúdo fica visível de cada vez
  conteudos.forEach((c) => (c.style.display = "none"));

  // Mostra apenas o conteúdo cujo ID foi recebido na função
  // Ex: id = "fisioterapia" → mostra só essa secção
  document.getElementById(id).style.display = "block";

  // Vai buscar todos os botões do menu dos tratamentos
  // (para limpar o estado "ativo")
  let botoes = document.querySelectorAll(".botoes-tratamento button");

  // Remove a classe "ativo" de todos os botões
  // Isto serve para tirar o destaque do botão anterior
  botoes.forEach((b) => b.classList.remove("ativo"));

  // Adiciona a classe "ativo" ao botão que foi clicado
  // event.target = botão que o utilizador clicou
  // Isto serve para destacar visualmente o botão atual
  event.target.classList.add("ativo");
}