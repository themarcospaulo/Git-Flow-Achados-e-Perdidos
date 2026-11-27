const formulario = document.querySelector("#cadastro");
const lista = document.querySelector("#lista");
const vazio = document.querySelector("#vazio");
const aviso = document.querySelector("#aviso");
const campoData = formulario.elements.data;

function dataLocal() {
  const agora = new Date();
  const mes = String(agora.getMonth() + 1).padStart(2, "0");
  const dia = String(agora.getDate()).padStart(2, "0");
  return `${agora.getFullYear()}-${mes}-${dia}`;
}

campoData.max = dataLocal();
campoData.addEventListener("focus", () => {
  campoData.max = dataLocal();
});

formulario.addEventListener("input", (evento) => {
  evento.target.setCustomValidity("");
  aviso.textContent = "";
});

function adicionarTexto(item, tag, texto) {
  const elemento = document.createElement(tag);
  elemento.textContent = texto;
  item.append(elemento);
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  campoData.max = dataLocal();
  const { objeto, descricao, local, retirada } = formulario.elements;
  for (const campo of [objeto, descricao, local, retirada]) {
    campo.setCustomValidity(campo.value.trim() ? "" : "Preencha este campo.");
  }
  if (!formulario.reportValidity()) return;

  const item = document.createElement("li");
  const nome = objeto.value.trim();
  const data = campoData.value.split("-").reverse().join("/");
  adicionarTexto(item, "h3", nome);
  adicionarTexto(item, "p", descricao.value.trim());
  adicionarTexto(item, "p", `Encontrado em ${local.value.trim()} no dia ${data}.`);
  adicionarTexto(item, "p", `Retirar em: ${retirada.value.trim()}`);

  const botao = document.createElement("button");
  botao.type = "button";
  botao.textContent = "Marcar como devolvido";
  botao.addEventListener("click", () => {
    const estado = document.createElement("span");
    estado.className = "devolvido";
    estado.textContent = "Devolvido";
    botao.replaceWith(estado);
    aviso.textContent = `Devolução registrada: ${nome}.`;
  });
  item.append(botao);
  lista.prepend(item);
  vazio.hidden = true;
  aviso.textContent = `Objeto cadastrado: ${nome}.`;
  formulario.reset();
  objeto.focus();
});
