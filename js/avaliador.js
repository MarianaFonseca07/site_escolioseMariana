// Guarda todos os passos do quiz
let steps = document.querySelectorAll(".step");

// Botões de navegação
let nextBtn = document.getElementById("next");
let prevBtn = document.getElementById("prev");

// Local onde aparecem os avisos
let warning = document.getElementById("warning");

// Começa no primeiro passo
let currentStep = 0;

/*
  Mostra o passo atual
*/
function showStep(index) {

  // Percorre todos os passos
  steps.forEach((step, i) => {

    // Mostra apenas o passo atual
    step.classList.toggle("active", i === index);
  });

  // Esconde o botão voltar no primeiro passo
  if (index === 0) {
    prevBtn.style.display = "none";
  } else {
    prevBtn.style.display = "inline-block";
  }

  // Muda o texto do botão antes do resultado final
  if (index === steps.length - 2) {
    nextBtn.textContent = "Finalizar";
  } else {
    nextBtn.textContent = "Seguinte →";
  }

  // Quando chega ao último ecrã
  if (index === steps.length - 1) {
    nextBtn.style.display = "none";
    calcularResultado();
  } else {
    nextBtn.style.display = "inline-block";
  }

  // Limpa mensagens de aviso
  warning.textContent = "";
}

/*
  Verifica se o utilizador respondeu
  às perguntas do passo atual
*/
function validarStep() {

  let step = steps[currentStep];
  let inputs = step.querySelectorAll("input");

  // -------------------------
  // Validar idade
  // -------------------------
  if (step.querySelector("#idade")) {

    let idade = document.getElementById("idade");
    let erro = document.getElementById("idadeErro");

    if (idade.value === "" || idade.value < 0) {

        erro.textContent = "A idade tem de ser um número positivo";

      return false;

    } else {

      erro.textContent = "";
    }
  }

  // -------------------------
  // Validar perguntas rádio
  // -------------------------
  let radios = [];

  inputs.forEach(function (input) {

    if (input.type === "radio") {
      radios.push(input);
    }

  });

  // Se não existir nenhum radio
  if (radios.length === 0) {
    return true;
  }

  // Guardar grupos sem repetir
  let grupos = [];

  radios.forEach(function (radio) {

    if (!grupos.includes(radio.name)) {
      grupos.push(radio.name);
    }

  });

  // Verificar se todos os grupos têm resposta
  for (let i = 0; i < grupos.length; i++) {

    let selecionado =
      document.querySelector(
        'input[name="' + grupos[i] + '"]:checked'
      );

    if (!selecionado) {
      return false;
    }
  }

  return true;
}

/*
  Botão Seguinte
*/
nextBtn.onclick = function () {

  if (!validarStep()) {

    warning.textContent =
      "Responda a todas as perguntas!";

    return;
  }

  currentStep++;

  showStep(currentStep);
};

/*
  Botão Voltar
*/
prevBtn.onclick = function () {

  currentStep--;

  showStep(currentStep);
};

/*
  Calcula o resultado final
*/
function calcularResultado() {

  // Respostas selecionadas
  let respostas =
    document.querySelectorAll(
      'input[type="radio"]:checked'
    );

  // Contador de respostas "Sim"
  let sim = 0;

  respostas.forEach(function (resposta) {

    if (resposta.value === "sim") {
      sim++;
    }

  });

  let resultado = "";
  let descricao = "";

  // Definir classificação
  if (sim <= 2) {

    resultado = sim + ' respostas "Sim"';
    descricao = "Baixo indício de escoliose.";

  } else if (sim <= 5) {

    resultado = sim + ' respostas "Sim"';
    descricao = "Existe possibilidade de escoliose.";

  } else {

    resultado = sim + ' respostas "Sim"';
    descricao = "Alto indício de escoliose.";
  }

  // Mostrar resultado
  document.getElementById("resultado").innerText =
    resultado;

  // Mostrar descrição
  document.getElementById("descricao").innerHTML =
    descricao +
    "<br><span class='medico'>Em dúvida, consulte um médico.</span>";
}

// Mostrar o primeiro passo
showStep(currentStep);