const botaoOuvir = document.getElementById("btnOuvir");
const barra = document.getElementById("barraLeitor");

const btnTogglePlay = document.getElementById("btnTogglePlay");
const iconTogglePlay = document.getElementById("iconTogglePlay");

const btnAvancar = document.getElementById("btnAvancar");
const btnRecuar = document.getElementById("btnRecuar");
const btnFechar = document.getElementById("btnFechar");

const progressoContainer = document.getElementById("progressoContainer");
const progressoBarra = document.getElementById("progressoBarra");
const tempoRestante = document.getElementById("tempoRestante");

let utterance;
let pausado = false;

// DIVIDIR TEXTO EM FRASES
let texto = document.body.innerText;
let frases = texto.split(/(?<=[.!?])\s+/);
let fraseAtual = 0;

/* ============================
   TEMPO TOTAL DE LEITURA
   ============================ */

let totalPalavras = texto.split(/\s+/).length;
let tempoTotalSeg = Math.round((totalPalavras / 100) * 60); // 100 wpm

function formatar(seg) {
  let m = Math.floor(seg / 60);
  let s = seg % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

tempoRestante.innerText = formatar(tempoTotalSeg);

/* ============================
   ATUALIZAR PROGRESSO
   ============================ */

function atualizarProgresso() {
  let percent = (fraseAtual / frases.length) * 100;
  progressoBarra.style.width = percent + "%";

  let tempoLido = Math.round((fraseAtual / frases.length) * tempoTotalSeg);
  let falta = tempoTotalSeg - tempoLido;
  tempoRestante.innerText = formatar(falta);
}

/* ============================
   LER FRASE
   ============================ */

function lerFrase(i) {
  speechSynthesis.cancel();

  utterance = new SpeechSynthesisUtterance(frases[i]);
  utterance.lang = "pt-PT";
  utterance.rate = 0.65;

  utterance.onend = () => {
    if (!pausado) {
      fraseAtual++;
      atualizarProgresso();
      if (fraseAtual < frases.length) {
        lerFrase(fraseAtual);
      }
    }
  };

  speechSynthesis.speak(utterance);
}

/* ============================
   EVENTOS
   ============================ */

botaoOuvir.addEventListener("click", () => {
  barra.classList.remove("hidden");
  fraseAtual = 0;
  atualizarProgresso();
  lerFrase(fraseAtual);
});

// PAUSAR / RETOMAR
btnTogglePlay.addEventListener("click", () => {
  if (!pausado) {
    speechSynthesis.pause();
    pausado = true;
    iconTogglePlay.src = "/img/icones/play.png";
    btnTogglePlay.title = "Retomar";
  } else {
    speechSynthesis.resume();
    pausado = false;
    iconTogglePlay.src = "/img/icones/pausa.png";
    btnTogglePlay.title = "Pausar";
  }
});

// AVANÇAR
btnAvancar.addEventListener("click", () => {
  fraseAtual = Math.min(frases.length - 1, fraseAtual + 1);
  pausado = false;
  iconTogglePlay.src = "/img/icones/pausa.png";
  speechSynthesis.cancel();
  atualizarProgresso();
  lerFrase(fraseAtual);
});

// RECUAR
btnRecuar.addEventListener("click", () => {
  fraseAtual = Math.max(0, fraseAtual - 1);
  pausado = false;
  iconTogglePlay.src = "/img/icones/pausa.png";
  speechSynthesis.cancel();
  atualizarProgresso();
  lerFrase(fraseAtual);
});

// FECHAR
btnFechar.addEventListener("click", () => {
  speechSynthesis.cancel();
  barra.classList.add("hidden");
});

/* ============================
   CLICAR NA BARRA DE PROGRESSO
   ============================ */

progressoContainer.addEventListener("click", (e) => {
  const rect = progressoContainer.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const percent = x / rect.width;

  fraseAtual = Math.floor(percent * frases.length);

  pausado = false;
  iconTogglePlay.src = "/img/icones/pausa.png";

  atualizarProgresso();
  lerFrase(fraseAtual);
});

/* AUMENTAR LETRA - ZOOM GLOBAL */
const btnZoom = document.getElementById("btnZoom");
const zoomBox = document.getElementById("zoomBox");
const sliderZoom = document.getElementById("sliderZoom");
const resetZoom = document.getElementById("resetZoom");

// Mostrar/esconder barra ao clicar no A+
btnZoom.onclick = () => {
    zoomBox.classList.toggle("escondido");
};

// Slider normal
sliderZoom.oninput = () => {
    let valor = sliderZoom.value;
    document.body.style.zoom = valor + "%";
    localStorage.setItem("zoomGlobal", valor);
};

// Bolinha fixa → reset para 100%
resetZoom.onclick = () => {
    sliderZoom.value = 100;
    document.body.style.zoom = "100%";
    localStorage.setItem("zoomGlobal", 100);
};

// Carregar zoom guardado
window.onload = () => {
    let guardado = localStorage.getItem("zoomGlobal");
    if (guardado) {
        sliderZoom.value = guardado;
        document.body.style.zoom = guardado + "%";
    }
};


/* PESQUISA */


const abrirPesquisa = document.getElementById("abrirPesquisa");

const fecharPesquisa = document.getElementById("fecharPesquisa");

const pesquisaOverlay = document.getElementById("pesquisaOverlay");

const pesquisaModal = document.getElementById("pesquisaModal");

const pesquisaInput = document.getElementById("pesquisaInput");

const pesquisaButton = document.getElementById("pesquisaButton");

const resultadosPesquisa = document.getElementById("resultadosPesquisa");

// ABRIR MODAL
abrirPesquisa.addEventListener("click", () => {
  pesquisaOverlay.style.display = "block";

  pesquisaModal.style.display = "block";

  pesquisaInput.focus();
});

// FECHAR MODAL
function fecharModal() {
  pesquisaOverlay.style.display = "none";

  pesquisaModal.style.display = "none";

  pesquisaInput.value = "";

  resultadosPesquisa.innerHTML = "";
}

fecharPesquisa.addEventListener("click", fecharModal);

pesquisaOverlay.addEventListener("click", fecharModal);

// PÁGINAS
const paginas = [
  {
    titulo: "Início",
    url: "/index.html",
  },

  {
    titulo: "Sobre a escoliose",
    url: "/html/sobre_a_escoliose.html",
  },

  {
    titulo: "Sintomas",
    url: "/html/sintomas.html",
  },

  {
    titulo: "Tratamentos",
    url: "/html/tratamentos.html",
  },

  {
    titulo: "Deteção e prevenção",
    url: "/html/detecao_e_prevencao.html",
  },

  {
    titulo: "Viver com escoliose",
    url: "/html/viver_com_escoliose.html",
  },

  {
    titulo: "Explorar",
    url: "/html/explorar.html",
  },

  {
    titulo: "Recursos",
    url: "/html/recursos.html",
  },

  {
    titulo: "Entrevistas",
    url: "/html/entrevistas.html",
  },

  {
    titulo: "Fale Connosco",
    url: "/html/fale_connosco.html",
  },
  {
    titulo: "Login",
    url: "/html/login.html",
  },
  {
    titulo: "Partilhar_testemunho",
    url: "/html/partilhar_testemunho.html",
  },
  {
    titulo: "Realidade Aumentada",
    url: "/html/realidade_aumentada.html",
  },
  {
    titulo: "Sobre nos",
    url: "/html/sobre_nos.html",
  },
];

// NORMALIZAR
function normalizar(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

// REMOVER TAGS HTML
function removerHTML(html) {
  const div = document.createElement("div");

  div.innerHTML = html;

  return div.textContent || div.innerText || "";
}

// DESTACAR PALAVRA
function destacarTexto(texto, termo) {
  const regex = new RegExp(`(${termo})`, "gi");

  return texto.replace(regex, '<span class="mark">$1</span>');
}

// PESQUISAR
async function pesquisar() {
  const termoOriginal = pesquisaInput.value.trim();

  const termo = normalizar(termoOriginal);

  resultadosPesquisa.innerHTML = "";

  if (!termo) {
    resultadosPesquisa.innerHTML = `
            <p>Escreva algo para pesquisar.</p>
        `;

    return;
  }

  let encontrou = false;

  for (const pagina of paginas) {
    try {
      const response = await fetch(pagina.url);

      const html = await response.text();

      const textoOriginal = removerHTML(html);

      const texto = normalizar(textoOriginal);

      if (texto.includes(termo)) {
        encontrou = true;

        const index = texto.indexOf(termo);

        const inicio = Math.max(0, index - 80);

        const fim = Math.min(textoOriginal.length, index + 120);

        let excerto = textoOriginal.substring(inicio, fim);

        excerto = destacarTexto(excerto, termoOriginal);

        const div = document.createElement("div");

        div.classList.add("resultado-item");

        div.innerHTML = `
                    <h4>${pagina.titulo}</h4>
                    <p>... ${excerto} ...</p>
                `;

        div.addEventListener("click", () => {
          window.location.href = `${pagina.url}?pesquisa=${encodeURIComponent(termoOriginal)}`;
        });

        resultadosPesquisa.appendChild(div);
      }
    } catch (erro) {
      console.log("Erro:", erro);
    }
  }

  if (!encontrou) {
    resultadosPesquisa.innerHTML = `
            <p>Nenhum resultado encontrado.</p>
        `;
  }
}

// BOTÃO
pesquisaButton.addEventListener("click", pesquisar);

// ENTER
pesquisaInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    pesquisar();
  }
});

// DESTACAR PALAVRA NA PÁGINA
window.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);

  const termo = params.get("pesquisa");

  if (!termo) return;

  document.body.innerHTML = document.body.innerHTML.replace(
    new RegExp(`(${termo})`, "gi"),

    '<span class="mark">$1</span>',
  );
});




/* RESPONSIVIDADE */
const hamburger = document.querySelector(".hamburger");
const nav = document.querySelector("header nav");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  nav.classList.toggle("open");
});

