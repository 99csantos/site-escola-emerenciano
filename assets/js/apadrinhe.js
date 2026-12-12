// Portal de apadrinhamento — galeria de alunos, cotas e envio pelo WhatsApp
// Para adicionar um aluno: coloque a foto em assets/img/alunos/ e acrescente uma linha abaixo.
// g: "a" para menina, "o" para menino (usado nos textos: "apadrinhar a Isabella" / "o Lucas").
// cotas: quantas das 4 cotas já estão preenchidas (0 a 4). Com 4/4 o aluno aparece como "Apadrinhado".

const ALUNOS = [
  { nome: "Alcides", foto: "alcides", g: "o", cotas: 4 },
  { nome: "Bernardo", foto: "bernardo", g: "o", cotas: 4 },
  { nome: "Daniela", foto: "daniela", g: "a", cotas: 0 },
  { nome: "Danielly", foto: "danielly", g: "a", cotas: 0 },
  { nome: "Ellen", foto: "ellen", g: "a", cotas: 0 },
  { nome: "Eloá", foto: "eloa", g: "a", cotas: 4 },
  { nome: "Flávia", foto: "flavia", g: "a", cotas: 4 },
  { nome: "Isabella", foto: "isabella", g: "a", cotas: 0 },
  { nome: "Izaque", foto: "izaque", g: "o", cotas: 0 },
  { nome: "Jullya", foto: "jullya", g: "a", cotas: 0 },
  { nome: "Larissa", foto: "larissa", g: "a", cotas: 0 },
  { nome: "Lucas", foto: "lucas", g: "o", cotas: 0 },
  { nome: "Mariana", foto: "mariana", g: "a", cotas: 0 },
  { nome: "Pedro", foto: "pedro", g: "o", cotas: 0 },
  { nome: "Rebeca", foto: "rebeca", g: "a", cotas: 0 },
  { nome: "Rejane", foto: "rejane", g: "a", cotas: 0 },
  { nome: "Robson", foto: "robson", g: "o", cotas: 4 },
  { nome: "Stefane", foto: "stefane", g: "a", cotas: 0 },
  { nome: "Wellem", foto: "wellem", g: "a", cotas: 0 },
  { nome: "Weverton", foto: "weverton", g: "o", cotas: 4 },
];

const VALOR_COTA = 50;
const TOTAL_COTAS = 4;
const CUSTO_ALUNO = 350; // custo mensal aproximado de um aluno
const POR_PAGINA = 12;

const TEXTO_COTAS = {
  1: "1 cota já ajuda a manter essa criança na escola. Outros padrinhos e ofertas se somam ao seu apoio.",
  2: "2 cotas dobram o seu apoio. Junto com outros padrinhos, você garante as aulas, a alimentação e os projetos dessa criança.",
  3: "3 cotas cobrem uma parte importante do custo mensal dessa criança.",
  4: "4 cotas é o maior apoio por criança e cobre mais da metade do custo mensal dela.",
};

const embaralhar = (lista) => {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const normalizar = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const fotoAluno = (a) => `assets/img/alunos/${a.foto}.jpg`;
const reais = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const livres = (a) => TOTAL_COTAS - a.cotas;
const disponiveis = () => ALUNOS.filter((a) => livres(a) > 0);

document.addEventListener("DOMContentLoaded", () => {
  // Prévia na home: 6 alunos aleatórios que levam ao portal
  const mini = document.getElementById("mini-alunos");
  if (mini) {
    mini.innerHTML = embaralhar(disponiveis()).slice(0, 6).map((a) =>
      `<a href="apadrinhe.html#aluno=${a.foto}"><img src="${fotoAluno(a)}" alt="${a.nome}, aluno${a.g === "a" ? "a" : ""} da escola" loading="lazy"><span>${a.nome}</span></a>`
    ).join("");
  }

  const grade = document.getElementById("alunos");
  if (!grade) return;

  const busca = document.getElementById("busca-aluno");
  const vazio = document.getElementById("portal-vazio");
  const modal = document.getElementById("modal-apadrinhar");
  let ordem = embaralhar(ALUNOS);
  let pagina = 0;
  let escolhido = null;

  function render(lista) {
    vazio.hidden = lista.length > 0;
    grade.innerHTML = lista.map((a, i) => `
      <button class="aluno${livres(a) === 0 ? " aluno--completo" : ""}" type="button" data-foto="${a.foto}" style="animation-delay:${i * 35}ms" aria-label="Conhecer ${a.nome}, ${a.cotas} de ${TOTAL_COTAS} cotas preenchidas">
        <span class="aluno__foto">
          <img src="${fotoAluno(a)}" alt="${a.nome}" loading="lazy">
          <span class="aluno__cotas">${a.cotas}/${TOTAL_COTAS}</span>
          ${livres(a) === 0 ? `<span class="aluno__selo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="m5 12 5 5 9-10"/></svg> Apadrinhad${a.g}</span>` : ""}
        </span>
        <span class="aluno__info">
          <span class="aluno__nome">${a.nome}</span>
          ${livres(a) === 0
            ? `<span class="aluno__cta aluno__cta--ok">Todas as cotas preenchidas</span>`
            : `<span class="aluno__cta">Apadrinhar <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>`}
        </span>
      </button>`).join("");
  }

  function mostrarPagina() {
    const inicio = (pagina * POR_PAGINA) % ordem.length;
    const lista = [...ordem.slice(inicio), ...ordem.slice(0, inicio)].slice(0, Math.min(POR_PAGINA, ordem.length));
    render(lista);
  }

  grade.addEventListener("click", (e) => {
    const card = e.target.closest(".aluno");
    if (card) abrir(ALUNOS.find((a) => a.foto === card.dataset.foto));
  });

  busca.addEventListener("input", () => {
    const termo = normalizar(busca.value.trim());
    if (!termo) return mostrarPagina();
    render(ALUNOS.filter((a) => normalizar(a.nome).includes(termo)));
  });

  document.getElementById("ver-outras").addEventListener("click", () => {
    busca.value = "";
    pagina += 1;
    if ((pagina * POR_PAGINA) >= ordem.length) { ordem = embaralhar(ALUNOS); pagina = 0; }
    mostrarPagina();
    grade.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  document.querySelectorAll("[data-escolher]").forEach((b) =>
    b.addEventListener("click", () => {
      const lista = disponiveis().filter((a) => a !== escolhido);
      abrir(lista[Math.floor(Math.random() * lista.length)]);
    })
  );

  // ---------- Modal ----------
  const etapas = modal.querySelectorAll("[data-etapa]");
  const radios = modal.querySelectorAll('input[name="cotas"]');
  const barras = modal.querySelectorAll(".cota__barra i");
  const form = document.getElementById("form-padrinho");

  function cotasSelecionadas() {
    return Number(modal.querySelector('input[name="cotas"]:checked').value);
  }

  function atualizarCotas() {
    const n = cotasSelecionadas();
    barras.forEach((b, i) => b.classList.toggle("on", i < n));
    modal.querySelector("[data-total]").textContent = reais(n * VALOR_COTA);
    const pct = Math.round((n * VALOR_COTA / CUSTO_ALUNO) * 100);
    const ja = escolhido.cotas;
    const prefixo = ja > 0 ? `${escolhido.nome} já tem ${ja} de ${TOTAL_COTAS} cotas preenchidas. ` : "";
    modal.querySelector("[data-cota-texto]").textContent =
      `${prefixo}${TEXTO_COTAS[n]} (Cerca de ${pct}% dos ~${reais(CUSTO_ALUNO).replace(",00", "")} que um aluno custa por mês.)`;
    modal.querySelectorAll("[data-resumo]").forEach((el) => {
      el.textContent = `${n} cota${n > 1 ? "s" : ""} · ${reais(n * VALOR_COTA)}/mês`;
    });
  }
  radios.forEach((r) => r.addEventListener("change", atualizarCotas));

  function irPara(n) {
    etapas.forEach((el) => { el.hidden = el.dataset.etapa !== String(n); });
    modal.querySelector(".modal__corpo").scrollTop = 0;
    if (n === 2) form.querySelector("input").focus();
  }

  function abrir(aluno) {
    escolhido = aluno;
    const img = modal.querySelector(".modal__foto img");
    img.src = fotoAluno(aluno);
    img.alt = aluno.nome;
    modal.querySelectorAll("[data-nome]").forEach((el) => { el.textContent = aluno.nome; });
    modal.querySelectorAll("[data-artigo]").forEach((el) => { el.textContent = aluno.g; });
    modal.querySelectorAll("[data-aluno]").forEach((el) => { el.textContent = aluno.g === "a" ? "Aluna" : "Aluno"; });
    modal.querySelectorAll("[data-ele]").forEach((el) => { el.textContent = aluno.g === "a" ? "ela" : "ele"; });
    modal.querySelector("[data-apadrinhado]").textContent = `Já apadrinhad${aluno.g}`;
    modal.querySelectorAll("[data-status]").forEach((el) => { el.textContent = `${aluno.cotas}/${TOTAL_COTAS} cotas preenchidas`; });
    if (livres(aluno) === 0) {
      irPara("completo");
    } else {
      // só as cotas que ainda estão livres podem ser escolhidas
      radios.forEach((r) => { r.disabled = Number(r.value) > livres(aluno); });
      modal.querySelector(`input[name="cotas"][value="${livres(aluno)}"]`).checked = true;
      atualizarCotas();
      irPara(1);
    }
    history.replaceState(null, "", `#aluno=${aluno.foto}`);
    if (!modal.open) modal.showModal();
  }

  modal.querySelector("[data-avancar]").addEventListener("click", () => irPara(2));
  modal.querySelector("[data-voltar]").addEventListener("click", () => irPara(1));
  modal.querySelector(".modal__fechar").addEventListener("click", () => modal.close());
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });
  modal.addEventListener("close", () => history.replaceState(null, "", location.pathname));

  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const d = new FormData(form);
    const n = cotasSelecionadas();
    const msg = [
      `Olá, Rosana! Vim pelo site da Escola Pr. José Emílio Emerenciano e quero apadrinhar ${escolhido.g} *${escolhido.nome}*.`,
      "",
      `*Cotas:* ${n} (${reais(n * VALOR_COTA)}/mês)${escolhido.cotas > 0 ? ` — ${escolhido.nome} já tinha ${escolhido.cotas}/${TOTAL_COTAS}` : ""}`,
      "",
      `*Nome:* ${d.get("nome")}`,
      `*Cidade:* ${d.get("cidade")}`,
      `*Telefone:* ${d.get("telefone")}`,
      `*E-mail:* ${d.get("email")}`,
      d.get("igreja") ? `*Igreja:* ${d.get("igreja")}` : null,
      "",
      "Pode me enviar os próximos passos?",
    ].filter((l) => l !== null).join("\n");
    registrarNaPlanilha("apadrinhamento", {
      crianca: escolhido.nome, cotas: n, valor: n * VALOR_COTA,
      nome: d.get("nome"), cidade: d.get("cidade"), telefone: d.get("telefone"), email: d.get("email"), igreja: d.get("igreja"),
      consentimento: d.get("consentimento") ? "Sim" : "Não", website: d.get("website"),
    });
    window.open(linkWhats(CONTATO.whatsApadrinhamento, msg), "_blank", "noopener");
  });

  // Abre direto um aluno quando o link vem da home (#aluno=nome)
  const hash = location.hash.match(/aluno=([\w-]+)/);
  mostrarPagina();
  if (hash) {
    const a = ALUNOS.find((x) => x.foto === hash[1]);
    if (a) abrir(a);
  }
});
