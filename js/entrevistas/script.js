/* =========================
   ELEMENTOS DA PÁGINA
========================= */

// caixa de detalhe da entrevista
let detalhe = document.getElementById("detalhe");

// lista principal de pessoas
let lista = document.getElementById("lista");


/* ABRIR ENTREVISTA */

function abrirEntrevista(id) {

  // vai buscar a pessoa ao objeto "dados"
  let pessoa = dados[id];

  // esconder lista e mostrar detalhe
  lista.style.display = "none";
  detalhe.style.display = "block";

  // preencher imagem
  document.getElementById("foto").src = pessoa.foto;

  // preencher nome
  document.getElementById("nome").innerText = pessoa.nome;

  // preencher descrição
  document.getElementById("descricao").innerText = pessoa.descricao;

  // preencher vídeo
  document.getElementById("video").src = pessoa.video;

  // área dos tópicos (accordion)
  let topicos = document.getElementById("topicos");

  // limpar conteúdo antigo
  topicos.innerHTML = "";

  /*  CRIAR CADA TÓPICO */

  pessoa.topicos.forEach((topico) => {

    // criar bloco novo
    let div = document.createElement("div");

    div.classList.add("topico");

    // HTML do accordion
    div.innerHTML = `
      <button class="accordion">

        <span>${topico.titulo}</span>

        <img class="seta" src="/img/icones/seta.png" alt="seta">

      </button>

      <div class="conteudo">

        ${topico.perguntas
          .map((p) => `<p>${p}</p>`)
          .join("")}

      </div>
    `;

    // adicionar à página
    topicos.appendChild(div);
  });

  // ativar clique dos accordions
  ativarAccordion();
}


/* ACCORDION (abrir/fechar) */

function ativarAccordion() {

  // selecionar todos os botões accordion
  let botoes = document.querySelectorAll(".accordion");

  botoes.forEach((btn) => {

    btn.addEventListener("click", () => {

      // pega o conteúdo logo a seguir ao botão
      let conteudo = btn.nextElementSibling;

      // abre ou fecha o conteúdo
      if (conteudo.classList.contains("ativo")) {
        conteudo.classList.remove("ativo");
      } else {
        conteudo.classList.add("ativo");
      }

      // muda estilo do botão (seta, etc)
      if (btn.classList.contains("aberto")) {
        btn.classList.remove("aberto");
      } else {
        btn.classList.add("aberto");
      }

    });

  });
}


/*  VOLTAR PARA LISTA */

// botão voltar
document.getElementById("voltar").addEventListener("click", () => {

  // esconder detalhe
  detalhe.style.display = "none";

  // mostrar lista
  lista.style.display = "block";
});