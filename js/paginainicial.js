
// Vai buscar todos os testemunhos (slides)
let testemunhos = document.querySelectorAll(".testemunho");

// Botão "anterior"
let prevBtn = document.querySelector(".prev");

// Botão "seguinte"
let nextBtn = document.querySelector(".next");


// VARIÁVEL QUE GUARDA O SLIDE ATUAL

let index = 0;


// FUNÇÃO: MOSTRAR UM TESTEMUNHO

function mostrarSlide(i) {

  // Primeiro: esconder todos os testemunhos
  testemunhos.forEach(function (t) {
    t.classList.remove("active");
  });

  // Depois: mostrar só o escolhido
  testemunhos[i].classList.add("active");
}


// FUNÇÃO: PRÓXIMO SLIDE

function proximo() {

  // aumenta o índice
  index = index + 1;

  // se passar do último volta ao primeiro
  if (index >= testemunhos.length) {
    index = 0;
  }

  // mostra o slide
  mostrarSlide(index);
}



// FUNÇÃO: SLIDE ANTERIOR

function anterior() {

  // diminui o índice
  index = index - 1;

  // se for menor que 0 vai para o último
  if (index < 0) {
    index = testemunhos.length - 1;
  }

  // mostra o slide
  mostrarSlide(index);
}


// BOTÕES (EVENTOS)

// Quando clicas no botão "seguinte"
nextBtn.addEventListener("click", proximo);

// Quando clicas no botão "anterior"
prevBtn.addEventListener("click", anterior);



// INICIAR SLIDER


// mostrar o primeiro testemunho
mostrarSlide(index);



// AUTOMÁTICO (SLIDES A MUDAR SOZINHOS)


// A cada 4 segundos muda para o próximo slide
setInterval(proximo, 4000);