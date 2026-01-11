const imagens = [
  "https://ichef.bbci.co.uk/ace/ws/640/cpsprodpb/18d0/live/88ff5600-d979-11ef-a5c8-1da73bd59591.jpg.webp", 
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRh30AQKP6mr3Oz3QBLJ7KPVog31LbgMdEwZQ&s", 
  "https://jpimg.com.br/uploads/2024/03/10-mitos-sobre-os-caes-da-raca-golden-retriever.jpg",
  
];
document.getElementById("btn-galeria").addEventListener("click", () => {
  const galeria = document.getElementById("imagens-galeria");
  galeria.innerHTML = "";
  imagens.forEach((src) => {
    const img = document.createElement("img");
    img.src = src;
    img.alt = "Foto de cachorro";
    galeria.appendChild(img);
  });
});

// Informações por raça
const racas = {
  "Labrador Retriever": "É um ótimo cão para famílias e muito amigável.",
  "Golden Retriever": "Muito sociável, ideal para crianças.",
  "Poodle": "Altamente treinável e ótimo para quem tem alergia."
};

document.querySelectorAll("table tbody tr").forEach(row => {
  row.addEventListener("click", () => {
    const nomeRaca = row.children[0].textContent;
    alert(`Info extra: ${racas[nomeRaca] || "Mais informações em breve."}`);
  });
});


// Dicas de cuidados
const dicas = [
  "Escove os dentes do seu cachorro 3x por semana.",
  "Evite dar chocolate — é tóxico!",
  "Água fresca sempre disponível."
];
document.getElementById("btn-dica").addEventListener("click", () => {
  const aleatoria = dicas[Math.floor(Math.random() * dicas.length)];
  document.getElementById("dica-texto").textContent = aleatoria;
});

// Pesquisa de raças por característica
const listaRacas = [
  { nome: "Labrador", caracteristica: "amigável" },
  { nome: "Pastor Alemão", caracteristica: "corajoso" },
  { nome: "Poodle", caracteristica: "inteligente" }
];
document.getElementById("campo-filtro").addEventListener("input", (e) => {
  const valor = e.target.value.toLowerCase();
  const resultado = document.getElementById("resultado-raças");
  resultado.innerHTML = "";
  listaRacas
    .filter((raca) => raca.caracteristica.includes(valor))
    .forEach((raca) => {
      const li = document.createElement("li");
      li.textContent = `${raca.nome} – ${raca.caracteristica}`;
      resultado.appendChild(li);
    });
});

// Conversor de medidas de comida
document.getElementById("btn-converter").addEventListener("click", () => {
  const xicaras = parseFloat(document.getElementById("xicaras").value);
  const gramas = xicaras * 100;
  document.getElementById(
    "resultado-conversao"
  ).textContent = `Isso equivale a aproximadamente ${gramas}g de ração.`;
});
