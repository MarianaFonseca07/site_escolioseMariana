function mostrar(id, event) {

  // Vai buscar todas as secções de conteúdo 
  let todos = document.querySelectorAll(".conteudo-tipo");

  // Esconde todas as secções para garantir que só uma aparece de cada vez
  todos.forEach((div) => {
    div.style.display = "none";
  });

  // Mostra apenas a secção cujo id foi passado na função
  document.getElementById(id).style.display = "block";

  // Vai buscar todos os botões do menu (para remover estado "ativo")
  let botoes = document.querySelectorAll(".botoes-tipos button");

  // Remove a classe "ativo" de todos os botões
  // (isto serve para limpar o destaque anterior)
  botoes.forEach((btn) => {
    btn.classList.remove("ativo");
  });

  // Adiciona a classe "ativo" ao botão que foi clicado
  // event.target = botão que disparou o clique
  // isto serve para destacar visualmente o botão atual
  event.target.classList.add("ativo");
}