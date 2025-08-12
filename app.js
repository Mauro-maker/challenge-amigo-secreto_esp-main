const names = [];

function agregarAmigo() {
  const input = document.getElementById("amigo");
  const name = input.value.trim();

  if (name !== "") {
    names.push(name);
    updateList();
    input.value = "";
    input.focus();
  } else {
      alert("Debes de agregar un Nombre.");
      return;

  }
}

function updateList() {
  const listDiv = document.getElementById("listaAmigos");
  listDiv.innerHTML = "";

  names.forEach((name, index) => {
    const p = document.createElement("p");
    p.textContent = `${index + 1}. ${name}`;
    listDiv.appendChild(p);
  });
}

function sortearAmigo() {
  if (names.length === 0) {
    alert("Agrega al menos un nombre primero.");
    return;
  }

  const randomIndex = Math.floor(Math.random() * names.length);
  const selected = names[randomIndex];

  const selectedDiv = document.getElementById("resultado");
  selectedDiv.textContent = `Seleccionado: ${selected}`;
}
