// ===== MODEL =====
const totalVagas = 10;

function getVagas() {
  return JSON.parse(localStorage.getItem("vagas")) || [];
}

function salvarVagas(vagas) {
  localStorage.setItem("vagas", JSON.stringify(vagas));
}

// ===== VIEW =====
function renderizarListas() {
  const listaVagas = document.getElementById("listaVagas");
  const vagasDisponiveis = document.getElementById("vagasDisponiveis");
  if (!listaVagas || !vagasDisponiveis) return;

  const vagas = getVagas();
  listaVagas.innerHTML = "";
  vagasDisponiveis.innerHTML = "";

  vagas.forEach((vaga, index) => {
    const li = document.createElement("li");
    li.textContent = `${vaga.placa} - ${vaga.proprietario} - Apt ${vaga.apartamento}/${vaga.bloco} - ${vaga.modelo} (${vaga.cor}) - Vaga ${vaga.vaga}`;

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remover";
    removeBtn.className = "remove-btn";
    removeBtn.onclick = () => removerVaga(index);

    li.appendChild(removeBtn);
    listaVagas.appendChild(li);
  });

  for (let i = 1; i <= totalVagas; i++) {
    if (!vagas.find((v) => v.vaga == i)) {
      const li = document.createElement("li");
      li.textContent = `Vaga ${i} disponível`;
      vagasDisponiveis.appendChild(li);
    }
  }
}

// ===== CONTROLLER =====
function adicionarVaga(vaga) {
  const vagas = getVagas();
  vagas.push(vaga);
  salvarVagas(vagas);
  console.log("Cadastro realizado:", vaga);
  alert("Cadastro realizado com sucesso!");
}

function removerVaga(index) {
  const vagas = getVagas();
  vagas.splice(index, 1);
  salvarVagas(vagas);
  renderizarListas();
}

// ===== EVENTOS =====
const cadastroForm = document.getElementById("cadastroForm");
if (cadastroForm) {
  cadastroForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const vaga = {
      placa: document.getElementById("placa").value,
      proprietario: document.getElementById("proprietario").value,
      apartamento: document.getElementById("apartamento").value,
      bloco: document.getElementById("bloco").value,
      modelo: document.getElementById("modelo").value,
      cor: document.getElementById("cor").value,
      vaga: document.getElementById("vaga").value,
    };

    adicionarVaga(vaga);
    cadastroForm.reset();
  });
}

renderizarListas();
