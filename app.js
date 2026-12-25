const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

function criar(tag, classe, texto) {
  const el = document.createElement(tag);
  if (classe) el.className = classe;
  if (texto) el.textContent = texto;
  return el;
}

// Dados da empresa
$$("[data-nome]").forEach((el) => (el.textContent = EMPRESA.nome));
$$("[data-cidade]").forEach((el) => (el.textContent = EMPRESA.cidade));
$("#aviso").hidden = Boolean(EMPRESA.whatsapp);

$("#email").textContent = EMPRESA.email;

// Quadro de serviços
const escolhidos = new Set();

function atualizarPedido() {
  const lista = SERVICOS.filter((s) => escolhidos.has(s));
  $("#resumo").textContent = lista.length
    ? `No pedido: ${lista.join(", ")}.`
    : "Nenhum serviço ligado. Você também pode só mandar uma mensagem.";
  const texto = lista.length
    ? `Olá! Gostaria de um orçamento para:\n${lista.map((s) => `- ${s}`).join("\n")}`
    : "Olá! Gostaria de um orçamento de serviço elétrico.";
  $("#email").href = `mailto:${EMPRESA.email}?subject=${encodeURIComponent("Pedido de orçamento")}&body=${encodeURIComponent(texto.replace(/\n/g, "\r\n"))}`;
  const numero = EMPRESA.whatsapp.replace(/\D/g, "");
  $$("[data-whats]").forEach((a) => (a.href = `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`));
}

SERVICOS.forEach((servico) => {
  const b = criar("button", "disjuntor");
  b.type = "button";
  b.setAttribute("aria-pressed", "false");
  const chave = criar("span", "chave");
  chave.setAttribute("aria-hidden", "true");
  b.append(chave, criar("span", "", servico));
  b.addEventListener("click", () => {
    const ligado = !escolhidos.has(servico);
    ligado ? escolhidos.add(servico) : escolhidos.delete(servico);
    b.setAttribute("aria-pressed", String(ligado));
    atualizarPedido();
  });
  $("#disjuntores").append(b);
});
atualizarPedido();

// Obras
// Os exemplos servem de modelo e não aparecem para o público.
const noComputador = ["", "localhost", "127.0.0.1"].includes(location.hostname);
const PUBLICAS = OBRAS.filter((o) => noComputador || !o.exemplo);
if (!PUBLICAS.length) $$('#obras, a[href="#obras"]').forEach((el) => (el.hidden = true));

function cartao(obra) {
  const emObra = obra.situacao === "instalacao";
  const el = criar("article", `obra ${obra.situacao}`);

  if (obra.foto) {
    const img = criar("img", "foto");
    img.src = obra.foto;
    img.alt = `${obra.exemplo ? "Foto ilustrativa" : "Foto da obra"}: ${obra.titulo}`;
    img.loading = "lazy";
    el.append(img);
  } else {
    el.append(criar("div", "foto vazia", "Foto da obra"));
  }

  const corpo = criar("div", "corpo");
  const linha = criar("p", "situacao", emObra ? "Em instalação" : "Concluída");
  if (obra.exemplo) linha.append(criar("span", "exemplo", obra.foto ? "Exemplo, foto ilustrativa" : "Exemplo"));
  const local = [obra.local, emObra ? "" : obra.data].filter(Boolean).join(", ");
  corpo.append(linha, criar("h3", "", obra.titulo), criar("p", "local", local), criar("p", "", obra.descricao));

  if (emObra) {
    const etapas = criar("ol", "etapas");
    ETAPAS.forEach((nome, i) => {
      const n = i + 1;
      const li = criar("li", n < obra.etapa ? "feita" : n === obra.etapa ? "atual" : "", nome);
      if (n === obra.etapa) li.setAttribute("aria-current", "step");
      etapas.append(li);
    });
    corpo.append(etapas);
  }
  el.append(corpo);
  return el;
}

function mostrar(filtro) {
  const obras = PUBLICAS.filter((o) => filtro === "todas" || o.situacao === filtro);
  $("#lista").replaceChildren(
    ...(obras.length ? obras.map(cartao) : [criar("p", "", "Nenhuma obra publicada aqui por enquanto.")])
  );
  $$("[data-filtro]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filtro === filtro)));
}

$("#filtros").addEventListener("click", (e) => {
  const b = e.target.closest("[data-filtro]");
  if (b) mostrar(b.dataset.filtro);
});
mostrar("todas");
