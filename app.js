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
// A escolha fica guardada até a aba ser fechada, para não se perder na ida ao WhatsApp.
function lerEscolha() {
  try {
    return JSON.parse(sessionStorage.getItem("pedido")) || [];
  } catch {
    return [];
  }
}
function guardarEscolha() {
  try {
    sessionStorage.setItem("pedido", JSON.stringify([...escolhidos]));
  } catch {}
}
const escolhidos = new Set(lerEscolha().filter((s) => SERVICOS.includes(s)));

function atualizarPedido() {
  const lista = SERVICOS.filter((s) => escolhidos.has(s));
  $("#resumo").textContent = lista.length
    ? `No pedido: ${lista.join(", ")}.`
    : "Nenhum serviço ligado. Você também pode só mandar uma mensagem.";
  const texto = lista.length
    ? `Olá! Gostaria de um orçamento para:\n${lista.map((s) => `- ${s}`).join("\n")}`
    : "Olá! Gostaria de um orçamento de serviço elétrico.";
  $("#email").href = `mailto:${EMPRESA.email}?subject=${encodeURIComponent("Pedido de orçamento")}&body=${encodeURIComponent(texto.replace(/\n/g, "\r\n"))}`;
  // Cada serviço ligado acende um pouco mais as lâmpadas; com quatro, luz total.
  document.documentElement.style.setProperty("--luz", Math.min(lista.length, 4) / 4);
  $("#limpar").hidden = !lista.length;
  $("#barra-total").textContent = lista.length
    ? `${lista.length} ${lista.length === 1 ? "serviço" : "serviços"} no pedido`
    : "Atendimento pelo WhatsApp";
  $$(".disjuntor").forEach((b) => b.setAttribute("aria-pressed", String(escolhidos.has(b.textContent))));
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
    escolhidos.has(servico) ? escolhidos.delete(servico) : escolhidos.add(servico);
    guardarEscolha();
    atualizarPedido();
  });
  $("#disjuntores").append(b);
});
$("#limpar").addEventListener("click", () => {
  escolhidos.clear();
  guardarEscolha();
  atualizarPedido();
  $(".disjuntor").focus({ preventScroll: true });
});
atualizarPedido();

// No celular e no tablet, a barra de baixo some quando já há um botão do WhatsApp na tela.
const botoesVisiveis = new Set();
const vigia = new IntersectionObserver((itens) => {
  itens.forEach((i) => (i.isIntersecting ? botoesVisiveis.add(i.target) : botoesVisiveis.delete(i.target)));
  $("#barra").classList.toggle("escondida", botoesVisiveis.size > 0);
});
$$("main [data-whats]").forEach((a) => vigia.observe(a));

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
