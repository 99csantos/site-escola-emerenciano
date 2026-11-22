// Escola Pr. José Emílio Emerenciano — comportamento geral do site

// Contatos centralizados: troque aqui e todo o site atualiza
const CONTATO = {
  whatsEscola: "5575992225530",          // (75) 9 9222-5530 — secretaria
  whatsApadrinhamento: "5511988862913",  // (11) 9 8886-2913 — Rosana, coordenação do apadrinhamento
  email: "escolademontesanto@gmail.com",
  // URL do App da Web do Google Apps Script (planilha "Contatos Site Emerenciano").
  // Vazio = os formulários só abrem o WhatsApp, sem registrar na planilha.
  planilha: "https://script.google.com/macros/s/AKfycbzy3ttXfKON5tPhC0xsF4wcLs5t-_cG4ItdJwoFMfwDcCvamPftADG2JFJyOGgIkyZm/exec",
};

function linkWhats(numero, texto) {
  return `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
}

// Grava o envio na planilha do Google sem atrasar a abertura do WhatsApp.
// text/plain + no-cors evita a checagem de CORS que o Apps Script não responde.
function registrarNaPlanilha(tipo, dados) {
  if (!CONTATO.planilha) return;
  try {
    fetch(CONTATO.planilha, {
      method: "POST",
      mode: "no-cors",
      keepalive: true,
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ tipo, ...dados }),
    }).catch(() => {});
  } catch {}
}

document.addEventListener("DOMContentLoaded", () => {
  // Menu mobile
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.getElementById("menu");
  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      const aberto = menu.classList.toggle("aberto");
      toggle.setAttribute("aria-expanded", aberto);
    });
    menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => menu.classList.remove("aberto")));
  }

  // Links de WhatsApp com mensagem pronta: data-whats="escola|apadrinhamento" data-msg="..."
  document.querySelectorAll("[data-whats]").forEach((el) => {
    const numero = el.dataset.whats === "apadrinhamento" ? CONTATO.whatsApadrinhamento : CONTATO.whatsEscola;
    const msg = el.dataset.msg || "Olá! Vim pelo site da Escola Pr. José Emílio Emerenciano e gostaria de mais informações.";
    el.href = linkWhats(numero, msg);
    el.target = "_blank";
    el.rel = "noopener";
  });

  // Botões de copiar (PIX, conta)
  document.querySelectorAll("[data-copiar]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const texto = btn.dataset.copiar;
      try {
        await navigator.clipboard.writeText(texto);
      } catch {
        const t = document.createElement("textarea");
        t.value = texto; document.body.appendChild(t); t.select(); document.execCommand("copy"); t.remove();
      }
      const original = btn.textContent;
      btn.textContent = "Copiado!";
      btn.classList.add("ok");
      setTimeout(() => { btn.textContent = original; btn.classList.remove("ok"); }, 2000);
    });
  });

  // Animação de entrada
  const revelar = document.querySelectorAll(".revelar");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visivel"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    revelar.forEach((el) => io.observe(el));
  } else {
    revelar.forEach((el) => el.classList.add("visivel"));
  }

  // Formulário de contato → WhatsApp da escola
  const formContato = document.getElementById("form-contato");
  if (formContato) {
    formContato.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const d = new FormData(formContato);
      const destino = d.get("assunto") === "Apadrinhamento" ? CONTATO.whatsApadrinhamento : CONTATO.whatsEscola;
      const msg = [
        "Olá! Vim pelo site da Escola Pr. José Emílio Emerenciano.",
        "",
        `*Nome:* ${d.get("nome")}`,
        d.get("cidade") ? `*Cidade:* ${d.get("cidade")}` : null,
        `*Assunto:* ${d.get("assunto")}`,
        "",
        d.get("mensagem"),
      ].filter((l) => l !== null).join("\n");
      registrarNaPlanilha("contato", {
        nome: d.get("nome"), cidade: d.get("cidade"), assunto: d.get("assunto"), mensagem: d.get("mensagem"),
        consentimento: d.get("consentimento") ? "Sim" : "Não", website: d.get("website"),
      });
      window.open(linkWhats(destino, msg), "_blank", "noopener");
    });
  }

  // Galeria com filtros + lightbox
  const galeria = document.querySelector(".galeria");
  if (galeria) {
    const itens = [...galeria.querySelectorAll("button")];
    document.querySelectorAll(".filtro").forEach((f) => {
      f.addEventListener("click", () => {
        document.querySelectorAll(".filtro").forEach((x) => x.setAttribute("aria-pressed", "false"));
        f.setAttribute("aria-pressed", "true");
        const cat = f.dataset.filtro;
        itens.forEach((i) => { i.hidden = cat !== "todas" && i.dataset.cat !== cat; });
      });
    });

    const lb = document.getElementById("lightbox");
    const lbImg = lb.querySelector("img");
    const lbTxt = lb.querySelector("p");
    let atual = 0;
    const visiveis = () => itens.filter((i) => !i.hidden);
    const mostrar = (btn) => {
      const img = btn.querySelector("img");
      lbImg.src = img.src; lbImg.alt = img.alt; lbTxt.textContent = img.alt;
      atual = visiveis().indexOf(btn);
    };
    itens.forEach((btn) => btn.addEventListener("click", () => { mostrar(btn); lb.showModal(); }));
    const passo = (n) => { const v = visiveis(); mostrar(v[(atual + n + v.length) % v.length]); };
    lb.querySelector(".lightbox__nav--ant").addEventListener("click", () => passo(-1));
    lb.querySelector(".lightbox__nav--prox").addEventListener("click", () => passo(1));
    lb.querySelector(".lightbox__fechar").addEventListener("click", () => lb.close());
    lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
    lb.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") passo(-1);
      if (e.key === "ArrowRight") passo(1);
    });
  }

  const ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();
});
