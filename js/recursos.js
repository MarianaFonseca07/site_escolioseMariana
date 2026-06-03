//  BOTÕES (REFERÊNCIAS HTML) 

// Vai buscar o botão da cidade Lisboa
let btnLisboa = document.getElementById("btn-lisboa");

// Vai buscar o botão da cidade Porto
let btnPorto = document.getElementById("btn-porto");


//  ELEMENTOS DOS HOSPITAIS 

// Vai buscar todos os hospitais com classe "lisboa"
let hospitaisLisboa = document.querySelectorAll(".hospital.lisboa");

// Vai buscar todos os hospitais com classe "porto"
let hospitaisPorto = document.querySelectorAll(".hospital.porto");


//  MAPA (IMAGEM DA CIDADE) 

// Vai buscar a imagem dentro do elemento com classe "mapa"
let mapa = document.querySelector(".mapa img");


//  BOTÃO LISBOA 
btnLisboa.addEventListener("click", () => {

  // Troca a imagem do mapa para Lisboa
  mapa.src = "/img/lisboa.png";

  // Mostra todos os hospitais de Lisboa
  hospitaisLisboa.forEach((h) => (h.style.display = "block"));

  // Esconde todos os hospitais do Porto
  hospitaisPorto.forEach((h) => (h.style.display = "none"));

  // Ativa estilo visual do botão Lisboa (ex: cor ativa)
  btnLisboa.classList.add("ativo");

  // Remove estilo ativo do botão Porto
  btnPorto.classList.remove("ativo");
});


//  BOTÃO PORTO 
btnPorto.addEventListener("click", () => {

  // Troca a imagem do mapa para Porto
  mapa.src = "/img/porto.png";

  // Esconde todos os hospitais de Lisboa
  hospitaisLisboa.forEach((h) => (h.style.display = "none"));

  // Mostra todos os hospitais do Porto
  hospitaisPorto.forEach((h) => (h.style.display = "block"));

  // Ativa estilo visual do botão Porto
  btnPorto.classList.add("ativo");

  // Remove estilo ativo do botão Lisboa
  btnLisboa.classList.remove("ativo");
});