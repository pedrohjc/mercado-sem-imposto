/* Mercado Sem Imposto — lógica da página.
   Os dados ficam em produtos.js. Aqui não tem nenhum preço digitado. */
(function () {
  "use strict";

  /* ------------------------------------------------------------------ */
  /* Ícones genéricos (SVG). Nada de foto ou logo de marca.              */
  /* ------------------------------------------------------------------ */
  const ICONES = {
    console:
      '<rect x="15" y="5" width="13" height="38" rx="5"/><path d="M28 9c4 1 6 3 6 6v22c0 3-2 5-6 6"/><circle cx="21.5" cy="34" r="2.2"/><path d="M19 12h5"/>',
    "console-digital":
      '<rect x="15" y="5" width="13" height="38" rx="5"/><path d="M28 9c4 1 6 3 6 6v22c0 3-2 5-6 6"/><path d="M19 12h5"/>',
    jogo:
      '<rect x="10" y="5" width="28" height="38" rx="3"/><path d="M14 5v38"/><circle cx="26" cy="22" r="7"/><circle cx="26" cy="22" r="1.6"/><path d="M19 36h14"/>',
    carro:
      '<path d="M6 30v-6l5-9c1-2 2.5-3 5-3h16c2.5 0 4 1 5 3l5 9v6c0 1.5-1 2.5-2.5 2.5h-31C7 32.5 6 31.5 6 30z"/><path d="M9 23h30"/><circle cx="15" cy="33" r="4"/><circle cx="33" cy="33" r="4"/><path d="M21 28h6"/>',
    celular:
      '<rect x="14" y="4" width="20" height="40" rx="4"/><path d="M21 9h6"/><circle cx="24" cy="38" r="1.6"/>',
    luz:
      '<path d="M26 4 12 27h11l-3 17 16-24H25z"/>',
    gasolina:
      '<rect x="9" y="8" width="20" height="34" rx="2"/><path d="M9 20h20"/><path d="M29 16l6 5v14a3 3 0 0 0 6 0V18l-5-6"/><rect x="13" y="12" width="12" height="5" rx="1"/>',
    refrigerante:
      '<path d="M20 4h8v5c0 2 5 4 5 9v22a4 4 0 0 1-4 4H19a4 4 0 0 1-4-4V18c0-5 5-7 5-9z"/><path d="M15 24h18M15 33h18"/>',
    cerveja:
      '<path d="M12 12h20v28a3 3 0 0 1-3 3H15a3 3 0 0 1-3-3z"/><path d="M32 18h4a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-4"/><path d="M12 12c0-4 3-6 6-5 1-3 6-3 8 0 3-1 6 1 6 5"/><path d="M18 20v16M26 20v16"/>',
    shampoo:
      '<path d="M18 14h12l3 6v20a4 4 0 0 1-4 4H19a4 4 0 0 1-4-4V20z"/><path d="M21 14V9h6v5"/><path d="M24 9V5h7"/><path d="M19 27h10"/>',
    arroz:
      '<path d="M12 10c0-3 24-3 24 0l2 30c0 3-28 3-28 0z"/><path d="M12 10c3 3 21 3 24 0"/><ellipse cx="19" cy="27" rx="1.4" ry="3" transform="rotate(-25 19 27)"/><ellipse cx="26" cy="24" rx="1.4" ry="3" transform="rotate(20 26 24)"/><ellipse cx="28" cy="32" rx="1.4" ry="3" transform="rotate(-10 28 32)"/><ellipse cx="21" cy="34" rx="1.4" ry="3" transform="rotate(30 21 34)"/>',
    feijao:
      '<path d="M6 24h36c0 10-8 17-18 17S6 34 6 24z"/><ellipse cx="16" cy="20" rx="4" ry="2.8"/><ellipse cx="25" cy="18" rx="4" ry="2.8"/><ellipse cx="33" cy="21" rx="4" ry="2.8"/><ellipse cx="21" cy="23" rx="3.4" ry="2.4"/>',
    carne:
      '<path d="M9 22c0-9 9-14 18-13 8 1 13 7 12 14-1 8-8 13-16 13-9 0-14-5-14-14z"/><path d="M15 23c0-5 5-8 10-8"/><circle cx="29" cy="25" r="4"/>',
    cafe:
      '<path d="M10 18h24v12a10 10 0 0 1-10 10h-4a10 10 0 0 1-10-10z"/><path d="M34 21h3a4 4 0 0 1 0 8h-3"/><path d="M17 6c-2 3 2 5 0 8M24 6c-2 3 2 5 0 8"/><path d="M8 44h30"/>',
    leite:
      '<path d="M15 16 19 6h10l4 10v26a2 2 0 0 1-2 2H17a2 2 0 0 1-2-2z"/><path d="M15 16h18"/><path d="M19 6l-2 10M29 6l2 10"/><path d="M20 28c2-2 6-2 8 0s6 2 5 0"/>',
    pao:
      '<path d="M5 30c0-10 9-17 19-17s19 7 19 17c0 4-3 6-6 6H11c-3 0-6-2-6-6z"/><path d="M15 21l3 6M23 18l3 7M31 20l3 6"/>',
    acucar:
      '<path d="M13 8h22l2 34H11z"/><path d="M13 8l3-3h16l3 3"/><path d="M18 22h12v10H18z"/><path d="M21 22v10M27 22v10M18 27h12"/>',
    oleo:
      '<path d="M21 4h6v6l4 5v26a3 3 0 0 1-3 3h-8a3 3 0 0 1-3-3V15l4-5z"/><path d="M17 22h14M17 34h14"/><path d="M24 25c-2 2.5-2.5 4-1 5.2 1.4 1 3-.2 2.4-1.8-.3-1-.9-1.9-1.4-3.4z"/>',
    sabonete:
      '<rect x="7" y="17" width="34" height="20" rx="10"/><path d="M15 27c3-3 7-3 10 0s7 3 9 0"/><circle cx="33" cy="10" r="3"/><circle cx="40" cy="8" r="2"/><circle cx="26" cy="9" r="1.6"/>',
    pacote:
      '<path d="M12 8h24l3 34H9z"/><path d="M12 8l2-3h20l2 3"/><rect x="16" y="20" width="16" height="12" rx="2"/>',
    macarrao:
      '<path d="M12 8h24l3 34H9z"/><path d="M12 8l2-3h20l2 3"/><path d="M15 22c2-2 4 2 6 0s4 2 6 0 4 2 6 0M15 30c2-2 4 2 6 0s4 2 6 0 4 2 6 0"/>',
    caixa:
      '<path d="M10 12h24v31H10z"/><path d="M10 12l5-6h24l-5 6M34 12l5-6v31l-5 6"/><rect x="14" y="21" width="16" height="11" rx="1.5"/>',
    lata:
      '<ellipse cx="24" cy="9" rx="10" ry="3"/><path d="M14 9v30c0 1.7 4.5 3 10 3s10-1.3 10-3V9"/><path d="M14 17c0 1.7 4.5 3 10 3s10-1.3 10-3M14 33c0 1.7 4.5 3 10 3s10-1.3 10-3"/>',
    "lata-baixa":
      '<ellipse cx="24" cy="19" rx="16" ry="5"/><path d="M8 19v10c0 2.8 7 5 16 5s16-2.2 16-5V19"/><path d="M18 18.5h12"/>',
    pote:
      '<rect x="12" y="8" width="24" height="7" rx="2"/><path d="M13 15h22l-1.5 25a3 3 0 0 1-3 3h-13a3 3 0 0 1-3-3z"/><path d="M16 25h16"/>',
    bisnaga:
      '<path d="M14 8h20l-3 28H17z"/><path d="M14 8l2-3h16l2 3"/><rect x="20" y="36" width="8" height="7" rx="1.5"/><path d="M18 18h12"/>',
    biscoito:
      '<circle cx="24" cy="24" r="16"/><circle cx="18" cy="19" r="1.6"/><circle cx="28" cy="17" r="1.6"/><circle cx="30" cy="27" r="1.6"/><circle cx="20" cy="30" r="1.6"/><circle cx="24" cy="24" r="1.2"/>',
    frango:
      '<path d="M27 6c8-1 15 5 15 13s-7 13-14 11c-3-1-5 0-7 2l-5 5"/><path d="M27 6c-6 1-10 6-10 12 0 3 1 5 3 7"/><circle cx="12" cy="38" r="3"/><circle cx="16" cy="42" r="3"/>',
    embutido:
      '<path d="M8 30c4 6 12 8 20 6s12-8 13-16c0-3-3-5-6-4-2 6-6 11-12 13s-11 0-13-3c-2 0-3 2-2 4z"/><path d="M41 17l3-2M8 31l-3 2"/>',
    ovo:
      '<path d="M24 5c7 0 13 11 13 21a13 13 0 0 1-26 0C11 16 17 5 24 5z"/>',
    queijo:
      '<path d="M6 34 30 12l12 10v12z"/><path d="M6 34h36"/><circle cx="20" cy="29" r="2.5"/><circle cx="32" cy="27" r="2"/><circle cx="35" cy="20" r="1.5"/>',
    manteiga:
      '<path d="M5 22h32v16H5z"/><path d="M5 22l6-6h32l-6 6M37 38l6-6V16"/>',
    "pao-forma":
      '<path d="M8 22c0-8 5-12 16-12s16 4 16 12c0 2-1 3-3 3v15H11V25c-2 0-3-1-3-3z"/><path d="M17 25v15M24 25v15M31 25v15"/>',
    bolo:
      '<path d="M8 24h32v16H8z"/><path d="M8 24c2 4 6 4 8 0 2 4 6 4 8 0 2 4 6 4 8 0 2 4 6 4 8 0"/><path d="M24 12v8"/><path d="M24 6c-1.5 1.5-1.5 3 0 4 1.5-1 1.5-2.5 0-4z"/>',
    "long-neck":
      '<path d="M21 4h6v10c0 2 5 4 5 9v19a2 2 0 0 1-2 2H18a2 2 0 0 1-2-2V23c0-5 5-7 5-9z"/><path d="M16 28h16v8H16z"/>',
    agua:
      '<path d="M20 4h8v4c3 1 6 3 6 7v26a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3V15c0-4 3-6 6-7z"/><path d="M14 20h20M14 37h20"/><path d="M24 24c-2 3-3 5-1 6.5s3.5-.5 3-2.5c-.3-1-1-2-2-4z"/>',
    vinho:
      '<path d="M21 4h6v12c4 2 6 5 6 9v17a2 2 0 0 1-2 2H17a2 2 0 0 1-2-2V25c0-4 2-7 6-9z"/><path d="M15 28h18v10H15z"/><path d="M21 8h6"/>',
    frasco:
      '<path d="M17 17h14l3 6v18a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3V23z"/><path d="M20 17v-6h9l7 4"/><path d="M24 11V6"/><path d="M18 31h12"/>',
    esponja:
      '<rect x="6" y="16" width="36" height="18" rx="4"/><path d="M6 24h36"/><circle cx="14" cy="29" r="1.2"/><circle cx="22" cy="30" r="1.2"/><circle cx="30" cy="29" r="1.2"/><circle cx="36" cy="30" r="1.2"/>',
    rolo:
      '<ellipse cx="16" cy="22" rx="8" ry="12"/><ellipse cx="16" cy="22" rx="3" ry="4.5"/><path d="M16 10h18c4.4 0 8 5.4 8 12s-3.6 12-8 12H16"/><path d="M34 34v8H22"/>',
    spray:
      '<rect x="16" y="14" width="16" height="30" rx="3"/><path d="M18 14v-4h12v4"/><path d="M22 10V6h6"/><path d="M16 24h16"/>',
    escova:
      '<path d="M6 38 30 25"/><path d="M8 42 32 29"/><path d="M6 38l2 4M30 25l2 4"/><path d="M32 27l10-5"/><path d="M31 24v-7M35 22v-7M39 20v-7"/>',
    lamina:
      '<path d="M12 42 25 22"/><path d="M18 10l20 13-4 6-20-13z"/><path d="M20 14l14 9"/>',
    moto:
      '<circle cx="11" cy="32" r="7"/><circle cx="37" cy="32" r="7"/><path d="M11 32h9l6-10h8l3 10"/><path d="M26 22l-3-7h-6M30 15h5l2 5"/><path d="M20 22h-8"/>',
    pizza:
      '<path d="M24 42 8 12c10-6 22-6 32 0z"/><path d="M8 12c10-4 22-4 32 0"/><circle cx="20" cy="19" r="2.2"/><circle cx="29" cy="20" r="2.2"/><circle cx="24" cy="29" r="2.2"/>',
    chocolate:
      '<rect x="8" y="10" width="32" height="28" rx="3"/><path d="M8 19h32M8 28h32M19 10v28M29 10v28"/>',
    bala:
      '<ellipse cx="24" cy="24" rx="10" ry="7"/><path d="M14 24 5 17v14zM34 24l9-7v14z"/><path d="M20 19c-2 3-2 7 0 10M28 19c2 3 2 7 0 10"/>',
    pilha:
      '<rect x="15" y="10" width="18" height="34" rx="3"/><path d="M20 10V6h8v4"/><path d="M15 34h18"/><path d="M24 18v8M20 22h8"/>',
    lampada:
      '<path d="M24 5a13 13 0 0 0-8 23c2 2 3 4 3 7h10c0-3 1-5 3-7a13 13 0 0 0-8-23z"/><path d="M19 39h10M20 43h8"/>',
    peixe:
      '<path d="M6 24c6-9 16-12 25-8l11-6-3 14 3 14-11-6c-9 4-19 1-25-8z"/><circle cx="14" cy="22" r="1.6"/><path d="M22 18c2 4 2 8 0 12"/>',
  };

  function svgIcone(nome) {
    const corpo = ICONES[nome] || ICONES.arroz;
    return '<svg viewBox="0 0 48 48" aria-hidden="true">' + corpo + "</svg>";
  }

  /* ------------------------------------------------------------------ */
  /* Dados                                                               */
  /* ------------------------------------------------------------------ */
  const CONFIG = window.CONFIG || {};
  const temNumero = (v) => typeof v === "number" && isFinite(v) && v > 0;

  // Só aparece no site quem tem preço e percentual. O resto fica escondido.
  const todos = (window.PRODUTOS || [])
    .filter((p) => temNumero(p.preco_final) && typeof p.percentual_imposto === "number" && p.percentual_imposto > 0 && p.percentual_imposto < 1)
    .map((p, i) => {
      const sem = p.preco_final * (1 - p.percentual_imposto);
      return Object.assign({}, p, {
        ordem: i,
        loja: p.loja || "mercado",
        tipo: p.tipo || p.categoria,
        marca: p.marca || "",
        preco_sem_imposto: sem,
        valor_imposto: p.preco_final - sem,
      });
    });
  const porId = new Map(todos.map((p) => [p.id, p]));

  // As lojas: Mercado, Automóveis, Tecnologia (configuradas em produtos.js)
  const LOJAS = (CONFIG.lojas && CONFIG.lojas.length ? CONFIG.lojas : [{ id: "mercado", nome: "Mercado" }])
    .filter((l) => l.id === "mercado" || todos.some((p) => p.loja === l.id));
  const lojaPorId = new Map(LOJAS.map((l) => [l.id, l]));
  if (lojaPorId.has("mercado")) {
    const m = lojaPorId.get("mercado");
    m.setores = m.setores || CONFIG.setores;
    m.destaques = m.destaques || CONFIG.destaques;
  }
  let lojaAtiva = lojaPorId.has(location.hash.slice(1)) ? location.hash.slice(1) : LOJAS[0].id;
  let produtos = todos.filter((p) => p.loja === lojaAtiva);

  // Ordem de "Relevância": produtos com imposto alto primeiro, cesta básica no fim.
  LOJAS.forEach((loja) => ordenarDestaques(todos.filter((p) => p.loja === loja.id), loja.destaques || [], loja.ordem));
  function ordenarDestaques(produtos, destaques, criterio) {
    const usados = new Set();
    const lista = [];
    const porImpostoReais = (a, b) => b.valor_imposto - a.valor_imposto;
    destaques.forEach((tipo) => {
      const p = produtos.filter((x) => x.tipo === tipo && !x.cesta && !usados.has(x.id)).sort(porImpostoReais)[0];
      if (p) { usados.add(p.id); lista.push(p); }
    });
    produtos
      .filter((x) => !x.cesta && !usados.has(x.id))
      .sort(criterio === "reais"
        ? (a, b) => b.valor_imposto - a.valor_imposto
        : (a, b) => b.percentual_imposto - a.percentual_imposto || b.valor_imposto - a.valor_imposto)
      .forEach((p) => { usados.add(p.id); lista.push(p); });
    produtos.filter((x) => !usados.has(x.id)).forEach((p) => lista.push(p));
    lista.forEach((p, i) => { p.ordem = i; });
  }

  /* ------------------------------------------------------------------ */
  /* Formatação: sempre em reais                                         */
  /* ------------------------------------------------------------------ */
  const fmtInteiro = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0, minimumFractionDigits: 0 });
  const fmtCentavos = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const fmtDecimal = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 });

  // Valores estimados: inteiro quando grande, com centavos quando pequeno.
  function reais(v) {
    return Math.abs(v) < 100 ? fmtCentavos.format(v) : fmtInteiro.format(Math.round(v));
  }
  // Preço final (o que está na etiqueta da loja): com centavos, salvo se for redondo.
  function reaisFinal(v) {
    return Math.abs(v - Math.round(v)) < 0.005 ? fmtInteiro.format(v) : fmtCentavos.format(v);
  }
  function porcento(p) {
    return fmtDecimal.format(p * 100).replace(/,0$/, "") + "%";
  }
  // Separa "R$" do número para estilizar
  function precoHTML(texto) {
    const m = texto.match(/^(R\$)\s?(.*)$/);
    return m ? '<span class="moeda">R$</span><span class="numero">' + m[2] + "</span>" : texto;
  }
  const semAcento = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

  /* ------------------------------------------------------------------ */
  /* Estado                                                              */
  /* ------------------------------------------------------------------ */
  const semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const telaGrande = window.matchMedia("(min-width: 1024px)");
  const revelados = new Set();
  let sacola = carregarSacola();

  const POR_PAGINA = 24;
  const filtros = {
    setor: new Set(),
    tipo: new Set(),
    marca: new Set(),
    preco: new Set(),
    imposto: new Set(),
    oferta: new Set(),
  };
  let termoBusca = "";
  let ordem = "relevancia";
  let limite = POR_PAGINA;
  let buscaMarca = "";
  let todasAsMarcas = false;
  let todosOsTipos = false;

  function carregarSacola() {
    try {
      const bruto = JSON.parse(localStorage.getItem("mercado-sem-imposto:sacola") || "{}");
      const limpo = {};
      Object.keys(bruto).forEach((id) => {
        if (porId.has(id) && bruto[id] > 0) limpo[id] = Math.min(99, Math.floor(bruto[id]));
      });
      return limpo;
    } catch (e) {
      return {};
    }
  }
  function salvarSacola() {
    try { localStorage.setItem("mercado-sem-imposto:sacola", JSON.stringify(sacola)); } catch (e) { /* modo privado */ }
  }

  /* ------------------------------------------------------------------ */
  /* Elementos                                                           */
  /* ------------------------------------------------------------------ */
  const $ = (id) => document.getElementById(id);
  const grade = $("grade");
  const chaveGeral = $("chaveGeral");
  const painel = $("painelFiltros");

  $("coleta").textContent = CONFIG.coleta || "";


  /* ------------------------------------------------------------------ */
  /* Filtros                                                             */
  /* ------------------------------------------------------------------ */
  let SETORES = [];
  let FAIXAS_PRECO = [];
  let OFERTAS = [];
  // Faixas de preço de cada loja (limites em reais)
  const LIMITES = {
    mercado: [5, 10, 20, 50],
    automoveis: [80000, 120000, 200000, 400000],
    tecnologia: [500, 1500, 3000, 6000],
  };
  const fmtFaixa = (v) => "R$ " + (v >= 1000 && v % 1000 === 0 ? (v / 1000).toLocaleString("pt-BR") + " mil" : v.toLocaleString("pt-BR"));
  function prepararLoja() {
    const loja = lojaPorId.get(lojaAtiva);
    produtos = todos.filter((p) => p.loja === lojaAtiva);
    SETORES = (loja.setores || []).slice();
    produtos.forEach((p) => { if (!SETORES.includes(p.categoria)) SETORES.push(p.categoria); });
    SETORES = SETORES.filter((s) => produtos.some((p) => p.categoria === s));
    const l = LIMITES[lojaAtiva] || LIMITES.tecnologia;
    FAIXAS_PRECO = [{ id: "f0", nome: "Até " + fmtFaixa(l[0]), teste: (v) => v < l[0] }]
      .concat(l.slice(1).map((lim, i) => ({ id: "f" + (i + 1), nome: fmtFaixa(l[i]) + " a " + fmtFaixa(lim), teste: (v) => v >= l[i] && v < lim })))
      .concat([{ id: "f" + l.length, nome: "Acima de " + fmtFaixa(l[l.length - 1]), teste: (v) => v >= l[l.length - 1] }]);
    OFERTAS = [{ id: "promocao", nome: "Em oferta", teste: (p) => !!p.promocao }];
    if (produtos.some((p) => p.cesta)) OFERTAS.push({ id: "cesta", nome: "Cesta básica", teste: (p) => !!p.cesta });
    $("busca").placeholder = "Buscar entre " + produtos.length + " produtos de " + loja.nome;
    document.body.dataset.loja = lojaAtiva;
    $("lojas").innerHTML = LOJAS.map((x) =>
      '<a href="#' + x.id + '" data-loja="' + x.id + '"' + (x.id === lojaAtiva ? ' aria-current="page"' : "") + ">" + esc(x.nome) + "</a>").join("");
    const t = loja.titulo || CONFIG.titulo;
    if (t) $("tituloLoja").textContent = t;
    const explica = $("explicaLoja");
    if (explica) {
      explica.hidden = !loja.explica;
      if (loja.explica) explica.innerHTML = '<a href="' + esc(loja.explica.url) + '">' + esc(loja.explica.texto) + "</a>";
    }
  }
  function trocarLoja(id) {
    if (!lojaPorId.has(id) || id === lojaAtiva) return;
    lojaAtiva = id;
    Object.keys(filtros).forEach((g) => filtros[g].clear());
    termoBusca = "";
    $("busca").value = "";
    buscaMarca = "";
    todasAsMarcas = false;
    todosOsTipos = false;
    ordem = "relevancia";
    $("ordem").value = "relevancia";
    prepararLoja();
    mudou();
    atualizarChaveGeral();
    window.scrollTo({ top: 0, behavior: semMovimento ? "auto" : "smooth" });
  }
  const FAIXAS_IMPOSTO = [
    { id: "ate15", nome: "Até 15% do preço", teste: (v) => v < 0.15 },
    { id: "15a30", nome: "De 15% a 30%", teste: (v) => v >= 0.15 && v < 0.3 },
    { id: "30a40", nome: "De 30% a 40%", teste: (v) => v >= 0.3 && v < 0.4 },
    { id: "40mais", nome: "Mais de 40%", teste: (v) => v >= 0.4 },
  ];

  const ORDENS = {
    relevancia: { nome: "Relevância", f: (a, b) => a.ordem - b.ordem },
    "menor-preco": { nome: "Menor preço", f: (a, b) => a.preco_final - b.preco_final },
    "maior-preco": { nome: "Maior preço", f: (a, b) => b.preco_final - a.preco_final },
    "mais-imposto": { nome: "Mais imposto (%)", f: (a, b) => b.percentual_imposto - a.percentual_imposto || b.valor_imposto - a.valor_imposto },
    "menos-imposto": { nome: "Menos imposto (%)", f: (a, b) => a.percentual_imposto - b.percentual_imposto || a.valor_imposto - b.valor_imposto },
    "mais-imposto-reais": { nome: "Mais imposto (R$)", f: (a, b) => b.valor_imposto - a.valor_imposto },
  };

  // Testa um produto contra todos os filtros, menos o grupo "exceto"
  // (assim cada grupo mostra quantos produtos ainda dá para achar nele).
  function passa(p, exceto) {
    if (termoBusca) {
      const alvo = semAcento(p.nome + " " + p.marca + " " + p.tipo + " " + p.categoria + " " + (p.detalhe || ""));
      if (!semAcento(termoBusca).trim().split(/\s+/).every((t) => alvo.includes(t))) return false;
    }
    if (exceto !== "setor" && filtros.setor.size && !filtros.setor.has(p.categoria)) return false;
    if (exceto !== "tipo" && filtros.tipo.size && !filtros.tipo.has(p.tipo)) return false;
    if (exceto !== "marca" && filtros.marca.size && !filtros.marca.has(p.marca)) return false;
    if (exceto !== "preco" && filtros.preco.size && !FAIXAS_PRECO.some((f) => filtros.preco.has(f.id) && f.teste(p.preco_final))) return false;
    if (exceto !== "imposto" && filtros.imposto.size && !FAIXAS_IMPOSTO.some((f) => filtros.imposto.has(f.id) && f.teste(p.percentual_imposto))) return false;
    if (exceto !== "oferta" && filtros.oferta.size && !OFERTAS.every((f) => !filtros.oferta.has(f.id) || f.teste(p))) return false;
    return true;
  }
  const resultado = () => produtos.filter((p) => passa(p)).sort(ORDENS[ordem].f);

  function contarPor(grupo, chaveDe) {
    const c = new Map();
    produtos.forEach((p) => {
      if (!passa(p, grupo)) return;
      [].concat(chaveDe(p)).forEach((k) => c.set(k, (c.get(k) || 0) + 1));
    });
    return c;
  }

  function opcaoHTML(grupo, valor, nome, n) {
    const marcado = filtros[grupo].has(valor);
    const vazio = !n && !marcado;
    return (
      '<li><label class="opcao' + (vazio ? " vazia" : "") + '">' +
        '<input type="checkbox" data-grupo="' + grupo + '" value="' + esc(valor) + '"' + (marcado ? " checked" : "") + (vazio ? " disabled" : "") + ">" +
        '<span class="opcao-caixa" aria-hidden="true"></span>' +
        '<span class="opcao-nome">' + esc(nome) + "</span>" +
        '<span class="opcao-n">' + (n || 0) + "</span>" +
      "</label></li>"
    );
  }

  function grupoHTML(id, titulo, corpo, aberto) {
    return (
      '<details class="grupo" data-grupo-id="' + id + '"' + (aberto ? " open" : "") + ">" +
        "<summary><span>" + titulo + "</span>" +
          (filtros[id] && filtros[id].size ? '<span class="grupo-n">' + filtros[id].size + "</span>" : "") +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary>' +
        '<div class="grupo-corpo">' + corpo + "</div>" +
      "</details>"
    );
  }

  const gruposAbertos = new Set(["setor", "tipo", "marca", "preco", "imposto", "oferta"]);

  function desenharFiltros() {
    const nSetor = contarPor("setor", (p) => p.categoria);
    const nTipo = contarPor("tipo", (p) => p.tipo);
    const nMarca = contarPor("marca", (p) => p.marca);
    const nPreco = contarPor("preco", (p) => FAIXAS_PRECO.filter((f) => f.teste(p.preco_final)).map((f) => f.id));
    const nImposto = contarPor("imposto", (p) => FAIXAS_IMPOSTO.filter((f) => f.teste(p.percentual_imposto)).map((f) => f.id));
    const nOferta = contarPor("oferta", (p) => OFERTAS.filter((f) => f.teste(p)).map((f) => f.id));

    // Tipos: só os que existem no resultado (ou marcados), do mais comum ao menos comum
    const tipos = Array.from(new Set(produtos.map((p) => p.tipo)))
      .filter((t) => nTipo.get(t) || filtros.tipo.has(t))
      .sort((a, b) => (nTipo.get(b) || 0) - (nTipo.get(a) || 0) || a.localeCompare(b, "pt-BR"));
    const tiposVisiveis = todosOsTipos ? tipos : tipos.slice(0, 8);

    const marcas = Array.from(new Set(produtos.map((p) => p.marca).filter(Boolean)))
      .filter((m) => nMarca.get(m) || filtros.marca.has(m))
      .filter((m) => !buscaMarca || semAcento(m).includes(semAcento(buscaMarca)))
      .sort((a, b) => (filtros.marca.has(b) - filtros.marca.has(a)) || (nMarca.get(b) || 0) - (nMarca.get(a) || 0) || a.localeCompare(b, "pt-BR"));
    const marcasVisiveis = todasAsMarcas || buscaMarca ? marcas : marcas.slice(0, 8);

    const lista = (itens) => '<ul class="opcoes">' + itens.join("") + "</ul>";
    const mais = (qual, total, vendo, rotulo) =>
      total > vendo || qual
        ? '<button type="button" class="opcoes-mais" data-mais-de="' + rotulo + '">' + (qual ? "Ver menos" : "Ver todos (" + total + ")") + "</button>"
        : "";

    painel.querySelector("#gruposFiltro").innerHTML =
      grupoHTML("oferta", "Ofertas", lista(OFERTAS.map((f) => opcaoHTML("oferta", f.id, f.nome, nOferta.get(f.id)))), gruposAbertos.has("oferta")) +
      grupoHTML("setor", "Departamento", lista(SETORES.map((s) => opcaoHTML("setor", s, s, nSetor.get(s)))), gruposAbertos.has("setor")) +
      grupoHTML("tipo", "Tipo de produto",
        (tipos.length ? lista(tiposVisiveis.map((t) => opcaoHTML("tipo", t, t, nTipo.get(t)))) : '<p class="opcoes-nada">Nenhum tipo neste resultado.</p>') +
        mais(todosOsTipos, tipos.length, tiposVisiveis.length, "tipo"), gruposAbertos.has("tipo")) +
      grupoHTML("marca", "Marca",
        '<label class="busca-marca"><span class="sr">Buscar marca</span><input type="search" id="buscaMarca" placeholder="Buscar marca" value="' + esc(buscaMarca) + '" autocomplete="off"></label>' +
        (marcas.length ? lista(marcasVisiveis.map((m) => opcaoHTML("marca", m, m, nMarca.get(m)))) : '<p class="opcoes-nada">Nenhuma marca encontrada.</p>') +
        (buscaMarca ? "" : mais(todasAsMarcas, marcas.length, marcasVisiveis.length, "marca")), gruposAbertos.has("marca")) +
      grupoHTML("preco", "Preço", lista(FAIXAS_PRECO.map((f) => opcaoHTML("preco", f.id, f.nome, nPreco.get(f.id)))), gruposAbertos.has("preco")) +
      grupoHTML("imposto", "Imposto no preço", lista(FAIXAS_IMPOSTO.map((f) => opcaoHTML("imposto", f.id, f.nome, nImposto.get(f.id)))), gruposAbertos.has("imposto"));
  }

  function nomeDoFiltro(grupo, valor) {
    if (grupo === "preco") return FAIXAS_PRECO.find((f) => f.id === valor).nome;
    if (grupo === "imposto") return "Imposto: " + FAIXAS_IMPOSTO.find((f) => f.id === valor).nome.replace(" do preço", "");
    if (grupo === "oferta") return OFERTAS.find((f) => f.id === valor).nome;
    return valor;
  }
  const totalFiltros = () => Object.keys(filtros).reduce((n, g) => n + filtros[g].size, 0);

  /* ------------------------------------------------------------------ */
  /* Vitrine                                                             */
  /* ------------------------------------------------------------------ */
  function cardHTML(p, i) {
    return (
      '<article class="produto" id="produto-' + p.id + '" data-id="' + p.id + '">' +
        '<button type="button" class="produto-foto' + (p.imagem ? " com-foto" : "") + '" data-info="' + p.id + '" aria-label="Ver detalhes: ' + esc(p.nome) + '">' +
          '<span class="selos">' +
            (p.promocao ? '<span class="selo-oferta">Oferta</span>' : "") +
            (p.cesta ? '<span class="selo-cesta">Cesta básica</span>' : "") +
          "</span>" +
          fotoHTML(p, i < 8) +
        "</button>" +
        (p.marca ? '<p class="produto-marca">' + esc(p.marca) + "</p>" : "") +
        '<h3 class="produto-nome"><button type="button" class="produto-link" data-info="' + p.id + '">' + esc(p.nome) + "</button></h3>" +
        (p.detalhe ? '<p class="produto-detalhe">' + esc(p.detalhe) + "</p>" : "") +
        '<div class="etiqueta' + (p.preco_final >= 10000 ? " etiqueta-longa" : "") + '" data-estado="sem">' +
          '<span class="etiqueta-rotulo" aria-hidden="true">Sem imposto</span>' +
          '<span class="etiqueta-valor" aria-live="polite">' + precoHTML(reais(p.preco_sem_imposto)) + "</span>" +
        "</div>" +
        '<div class="revelacao" aria-hidden="true">' +
          '<div class="barra-divisao">' +
            '<span class="parte-produto" style="--parte:' + (1 - p.percentual_imposto) + '"></span>' +
            '<span class="parte-imposto" style="--parte:' + p.percentual_imposto + '"></span>' +
          "</div>" +
          '<p class="frase"><strong class="vermelho">' + reais(p.valor_imposto) + "</strong> " + (p.valor_imposto < 2 ? "é" : "são") + " imposto</p>" +
          '<button class="estimativa" type="button" data-info="' + p.id + '">' + porcento(p.percentual_imposto) + ' do preço <span class="i" aria-hidden="true">i</span></button>' +
        "</div>" +
        '<div class="produto-acoes">' +
          '<button class="botao-revelar" type="button" aria-pressed="false" data-revelar="' + p.id + '">Ver com imposto</button>' +
          '<button class="botao-adicionar" type="button" data-adicionar="' + p.id + '" aria-label="Adicionar ' + esc(p.nome) + ' ao carrinho">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg><span>Adicionar</span>' +
          "</button>" +
        "</div>" +
      "</article>"
    );
  }

  // Foto do produto; se não houver ou não carregar, fica o desenho do tipo
  function fotoHTML(p, primeira) {
    if (!p.imagem) return svgIcone(p.icone);
    return '<img class="foto" src="' + esc(p.imagem) + '" alt="" loading="' + (primeira ? "eager" : "lazy") + '" decoding="async" referrerpolicy="no-referrer" data-icone="' + esc(p.icone) + '">';
  }
  document.addEventListener("error", (e) => {
    const img = e.target;
    if (!img || !img.classList || !img.classList.contains("foto")) return;
    const caixa = img.parentElement;
    caixa.classList.remove("com-foto");
    img.outerHTML = svgIcone(img.dataset.icone);
  }, true);

  function desenharTrilha() {
    const partes = ['<button type="button" data-trilha="inicio">' + esc(lojaPorId.get(lojaAtiva).nome) + "</button>"];
    if (filtros.setor.size === 1) partes.push("<span>" + esc(Array.from(filtros.setor)[0]) + "</span>");
    if (filtros.tipo.size === 1) partes.push("<span>" + esc(Array.from(filtros.tipo)[0]) + "</span>");
    if (termoBusca.trim()) partes.push("<span>Busca: “" + esc(termoBusca.trim()) + "”</span>");
    if (partes.length === 1) partes.push("<span>Todos os produtos</span>");
    $("trilha").innerHTML = partes.join('<span class="trilha-sep" aria-hidden="true">›</span>');
  }

  function desenharChips() {
    const chips = [];
    Object.keys(filtros).forEach((g) => filtros[g].forEach((v) => {
      chips.push('<button type="button" class="chip" data-tirar-grupo="' + g + '" data-tirar-valor="' + esc(v) + '" aria-label="Tirar filtro ' + esc(nomeDoFiltro(g, v)) + '">' + esc(nomeDoFiltro(g, v)) +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17"/></svg></button>');
    }));
    if (chips.length > 1) chips.push('<button type="button" class="chip-limpar" data-limpar-filtros>Limpar tudo</button>');
    $("chips").innerHTML = chips.join("");
    $("chips").hidden = chips.length === 0;
  }

  function desenharDepartamentos() {
    const so = filtros.setor.size === 1 ? Array.from(filtros.setor)[0] : null;
    const nada = filtros.setor.size === 0;
    $("departamentos").innerHTML =
      '<button type="button" data-departamento="" aria-pressed="' + nada + '">Todos</button>' +
      SETORES.map((s) => '<button type="button" data-departamento="' + esc(s) + '" aria-pressed="' + (so === s) + '">' + esc(s) + "</button>").join("");
  }

  function desenharVitrine() {
    const lista = resultado();
    const visiveis = lista.slice(0, limite);

    $("contagem").innerHTML = "<strong>" + lista.length + "</strong> " + (lista.length === 1 ? "produto encontrado" : "produtos encontrados");
    const n = totalFiltros();
    $("abrirFiltros").querySelector(".botao-filtrar-n").textContent = n ? n : "";
    $("aplicarFiltros").textContent = lista.length ? "Ver " + lista.length + (lista.length === 1 ? " produto" : " produtos") : "Nenhum produto";
    $("limparFiltros").hidden = n === 0 && !termoBusca;

    grade.innerHTML = visiveis.length
      ? visiveis.map(cardHTML).join("")
      : '<div class="nada"><p><strong>Nenhum produto com esses filtros.</strong></p><p>Tire um filtro ou mude a busca.</p><button type="button" data-limpar-filtros>Limpar filtros e busca</button></div>';

    const pag = $("paginacao");
    if (lista.length > POR_PAGINA) {
      const resto = lista.length - visiveis.length;
      pag.hidden = false;
      pag.innerHTML =
        "<p>Mostrando " + visiveis.length + " de " + lista.length + " produtos</p>" +
        '<div class="paginacao-barra" aria-hidden="true"><span style="width:' + (100 * visiveis.length / lista.length) + '%"></span></div>' +
        (resto > 0 ? '<button type="button" class="ver-mais" id="carregarMais">Carregar mais ' + Math.min(resto, POR_PAGINA) + " produtos</button>" : "");
    } else {
      pag.hidden = true;
      pag.innerHTML = "";
    }

    // reaplica o estado sem animar
    visiveis.forEach((p) => {
      if (revelados.has(p.id)) aplicarRevelado($("produto-" + p.id), true, false);
    });
    desenharTrilha();
    desenharChips();
    desenharDepartamentos();
    desenharFiltros();
  }

  // Qualquer mudança de filtro volta para a primeira página
  function mudou() {
    limite = POR_PAGINA;
    desenharVitrine();
  }

  /* ------------------------------------------------------------------ */
  /* A revelação do imposto                                              */
  /* ------------------------------------------------------------------ */
  const DURACAO = 850;
  const animacoes = new WeakMap();

  function contar(el, de, ate, formatar) {
    if (animacoes.has(el)) cancelAnimationFrame(animacoes.get(el));
    if (semMovimento) { el.innerHTML = precoHTML(formatar(ate)); return; }
    const inicio = performance.now();
    const passo = (agora) => {
      const t = Math.min(1, (agora - inicio) / DURACAO);
      const e = 1 - Math.pow(1 - t, 3); // desacelera no fim
      const v = de + (ate - de) * e;
      el.innerHTML = precoHTML(t < 1 ? reais(v) : formatar(ate));
      if (t < 1) animacoes.set(el, requestAnimationFrame(passo));
      else animacoes.delete(el);
    };
    animacoes.set(el, requestAnimationFrame(passo));
  }

  function aplicarRevelado(card, revelar, animar) {
    if (!card) return;
    const p = porId.get(card.dataset.id);
    const etiqueta = card.querySelector(".etiqueta");
    const valor = card.querySelector(".etiqueta-valor");
    const rotulo = card.querySelector(".etiqueta-rotulo");
    const botao = card.querySelector(".botao-revelar");
    const revelacao = card.querySelector(".revelacao");

    card.classList.toggle("revelado", revelar);
    etiqueta.dataset.estado = revelar ? "com" : "sem";
    rotulo.textContent = revelar ? "Com imposto" : "Sem imposto";
    botao.textContent = revelar ? "Ver sem imposto" : "Ver com imposto";
    botao.setAttribute("aria-pressed", String(revelar));
    revelacao.setAttribute("aria-hidden", String(!revelar));
    revelacao.querySelectorAll("button").forEach((b) => (b.tabIndex = revelar ? 0 : -1));

    if (animar) {
      contar(valor, revelar ? p.preco_sem_imposto : p.preco_final, revelar ? p.preco_final : p.preco_sem_imposto, revelar ? reaisFinal : reais);
    } else {
      valor.innerHTML = precoHTML(revelar ? reaisFinal(p.preco_final) : reais(p.preco_sem_imposto));
    }
  }

  function alternarProduto(id, forcar) {
    const revelar = typeof forcar === "boolean" ? forcar : !revelados.has(id);
    if (revelar) revelados.add(id); else revelados.delete(id);
    aplicarRevelado($("produto-" + id), revelar, true);
    atualizarChaveGeral();
  }

  function atualizarChaveGeral() {
    const todos = produtos.length > 0 && produtos.every((p) => revelados.has(p.id));
    chaveGeral.setAttribute("aria-pressed", String(todos));
    chaveGeral.querySelector(".chave-texto").textContent = todos ? "Esconder o imposto de tudo" : "Mostrar o imposto de tudo";
  }

  chaveGeral.addEventListener("click", () => {
    const revelarTudo = chaveGeral.getAttribute("aria-pressed") !== "true";
    produtos.forEach((p) => {
      if (revelados.has(p.id) !== revelarTudo) alternarProduto(p.id, revelarTudo);
    });
    atualizarChaveGeral();
  });

  /* ------------------------------------------------------------------ */
  /* Painel de filtros (gaveta no celular, coluna no computador)         */
  /* ------------------------------------------------------------------ */
  const fundoFiltros = $("filtrosFundo");
  let focoAntesDosFiltros = null;

  function ajustarPainel() {
    if (telaGrande.matches) {
      document.body.classList.remove("filtros-abertos");
      fundoFiltros.hidden = true;
      painel.removeAttribute("inert");
      painel.removeAttribute("aria-hidden");
      painel.removeAttribute("role");
      painel.removeAttribute("aria-modal");
    } else if (!document.body.classList.contains("filtros-abertos")) {
      painel.setAttribute("inert", "");
      painel.setAttribute("aria-hidden", "true");
    }
  }
  function abrirFiltros() {
    focoAntesDosFiltros = document.activeElement;
    fundoFiltros.hidden = false;
    painel.removeAttribute("inert");
    painel.setAttribute("aria-hidden", "false");
    painel.setAttribute("role", "dialog");
    painel.setAttribute("aria-modal", "true");
    requestAnimationFrame(() => {
      document.body.classList.add("filtros-abertos");
      $("fecharFiltros").focus();
    });
  }
  function fecharFiltros() {
    if (telaGrande.matches) return;
    document.body.classList.remove("filtros-abertos");
    painel.setAttribute("aria-hidden", "true");
    painel.setAttribute("inert", "");
    setTimeout(() => { fundoFiltros.hidden = true; }, semMovimento ? 0 : 280);
    if (focoAntesDosFiltros) focoAntesDosFiltros.focus();
  }
  $("abrirFiltros").addEventListener("click", abrirFiltros);
  $("fecharFiltros").addEventListener("click", fecharFiltros);
  $("aplicarFiltros").addEventListener("click", () => {
    fecharFiltros();
    $("vitrine").scrollIntoView({ behavior: semMovimento ? "auto" : "smooth", block: "start" });
  });
  fundoFiltros.addEventListener("click", fecharFiltros);
  telaGrande.addEventListener("change", ajustarPainel);

  painel.addEventListener("change", (e) => {
    const c = e.target;
    if (c.matches("input[type=checkbox][data-grupo]")) {
      const g = filtros[c.dataset.grupo];
      if (c.checked) g.add(c.value); else g.delete(c.value);
      if (c.dataset.grupo === "setor") todosOsTipos = false;
      mudou();
      // devolve o foco para a mesma opção depois de redesenhar
      const igual = painel.querySelector('input[data-grupo="' + c.dataset.grupo + '"][value="' + CSS.escape(c.value) + '"]');
      if (igual) igual.focus();
    }
  });
  painel.addEventListener("input", (e) => {
    if (e.target.id === "buscaMarca") {
      buscaMarca = e.target.value;
      const pos = e.target.selectionStart;
      desenharFiltros();
      const campo = $("buscaMarca");
      campo.focus();
      campo.setSelectionRange(pos, pos);
    }
  });
  painel.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b && b.dataset.maisDe === "marca") { todasAsMarcas = !todasAsMarcas; desenharFiltros(); }
    if (b && b.dataset.maisDe === "tipo") { todosOsTipos = !todosOsTipos; desenharFiltros(); }
  });
  // lembra quais grupos ficaram abertos ou fechados
  painel.addEventListener("toggle", (e) => {
    const d = e.target;
    if (d.matches && d.matches("details[data-grupo-id]")) {
      if (d.open) gruposAbertos.add(d.dataset.grupoId); else gruposAbertos.delete(d.dataset.grupoId);
    }
  }, true);

  function limparTudo() {
    Object.keys(filtros).forEach((g) => filtros[g].clear());
    termoBusca = "";
    $("busca").value = "";
    buscaMarca = "";
    mudou();
  }
  $("limparFiltros").addEventListener("click", limparTudo);

  /* ------------------------------------------------------------------ */
  /* Carrinho                                                            */
  /* ------------------------------------------------------------------ */
  const elSacola = $("sacola");
  const fundo = $("sacolaFundo");
  let focoAntesDaSacola = null;

  function totais() {
    let sem = 0, imposto = 0, real = 0, itens = 0;
    Object.keys(sacola).forEach((id) => {
      const p = porId.get(id), q = sacola[id];
      sem += p.preco_sem_imposto * q;
      imposto += p.valor_imposto * q;
      real += p.preco_final * q;
      itens += q;
    });
    return { sem, imposto, real, itens };
  }

  function fraseComparacao(imposto) {
    if (imposto <= 0) return "";
    // Usa o produto escolhido em produtos.js; se o imposto não paga nem um,
    // usa o produto mais caro (entre os que têm "plural") que caiba no valor do imposto.
    const preferido = porId.get(CONFIG.unidadeComparacao);
    const porPreco = todos.filter((p) => p.plural).sort((a, b) => b.preco_final - a.preco_final);
    const unidade = (preferido && imposto >= preferido.preco_final)
      ? preferido
      : porPreco.find((p) => p.preco_final <= imposto) || porPreco[porPreco.length - 1];
    if (!unidade) return "";
    const n = imposto / unidade.preco_final;
    if (n < 1) {
      return "Só de imposto, você pagou <strong>" + reais(imposto) + "</strong>.";
    }
    const qtd = n >= 10 ? Math.floor(n).toLocaleString("pt-BR") : fmtDecimal.format(Math.floor(n * 10) / 10);
    const nome = qtd === "1" ? unidade.nome : (unidade.plural || unidade.nome);
    return "Só com o imposto, dava para levar mais <strong>" + qtd + " " + nome + "</strong>.";
  }

  function desenharSacola() {
    const t = totais();
    const ids = Object.keys(sacola);

    $("contador").hidden = t.itens === 0;
    $("contador").textContent = t.itens;
    $("abrirSacola").setAttribute("aria-label", t.itens ? "Abrir carrinho, " + t.itens + (t.itens === 1 ? " item" : " itens") : "Abrir carrinho");

    const barra = $("barraSacola");
    barra.hidden = t.itens === 0;
    $("barraItens").textContent = t.itens + (t.itens === 1 ? " item" : " itens");
    $("barraImposto").textContent = reais(t.imposto) + " de imposto";

    $("sacolaVazia").hidden = ids.length > 0;
    $("sacolaTotais").hidden = ids.length === 0;
    $("sacolaLista").innerHTML = ids
      .map((id) => {
        const p = porId.get(id), q = sacola[id];
        return (
          '<li class="sacola-item">' +
            '<div class="sacola-item-icone' + (p.imagem ? " com-foto" : "") + '">' + fotoHTML(p) + "</div>" +
            '<div class="sacola-item-info"><p class="sacola-item-nome">' + esc(p.nome) + (p.detalhe ? " <span>" + esc(p.detalhe) + "</span>" : "") + "</p>" +
              '<p class="sacola-item-precos"><span class="verde">' + reais(p.preco_sem_imposto * q) + '</span> + <span class="vermelho">' + reais(p.valor_imposto * q) + " de imposto</span></p></div>" +
            '<div class="quantidade" role="group" aria-label="Quantidade de ' + esc(p.nome) + '">' +
              '<button type="button" data-menos="' + id + '" aria-label="Tirar um">−</button>' +
              "<span>" + q + "</span>" +
              '<button type="button" data-mais="' + id + '" aria-label="Pôr mais um">+</button>' +
            "</div>" +
          "</li>"
        );
      })
      .join("");

    if (ids.length) {
      $("totalSem").textContent = reais(t.sem);
      $("totalImposto").textContent = reais(t.imposto);
      $("totalReal").textContent = reaisFinal(t.real);
      $("sacolaParteProduto").style.setProperty("--parte", t.sem / t.real);
      $("sacolaParteImposto").style.setProperty("--parte", t.imposto / t.real);
      $("comparacao").innerHTML = fraseComparacao(t.imposto);
    }
  }

  function mudarQuantidade(id, delta) {
    const q = (sacola[id] || 0) + delta;
    if (q <= 0) delete sacola[id]; else sacola[id] = Math.min(99, q);
    salvarSacola();
    desenharSacola();
  }

  function abrirSacola() {
    focoAntesDaSacola = document.activeElement;
    fundo.hidden = false;
    elSacola.removeAttribute("inert");
    elSacola.setAttribute("aria-hidden", "false");
    requestAnimationFrame(() => {
      document.body.classList.add("sacola-aberta");
      $("fecharSacola").focus();
    });
  }
  function fecharSacola() {
    document.body.classList.remove("sacola-aberta");
    elSacola.setAttribute("aria-hidden", "true");
    elSacola.setAttribute("inert", "");
    setTimeout(() => { fundo.hidden = true; }, semMovimento ? 0 : 280);
    if (focoAntesDaSacola) focoAntesDaSacola.focus();
  }

  $("abrirSacola").addEventListener("click", abrirSacola);
  $("barraSacola").addEventListener("click", abrirSacola);
  $("fecharSacola").addEventListener("click", fecharSacola);
  fundo.addEventListener("click", fecharSacola);
  $("limparSacola").addEventListener("click", () => { sacola = {}; salvarSacola(); desenharSacola(); });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (document.body.classList.contains("sacola-aberta")) fecharSacola();
    else if (document.body.classList.contains("filtros-abertos")) fecharFiltros();
  });
  $("sacolaLista").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.mais) mudarQuantidade(b.dataset.mais, 1);
    if (b.dataset.menos) mudarQuantidade(b.dataset.menos, -1);
  });

  function confirmarAdicao(botao) {
    const span = botao.querySelector("span");
    botao.classList.add("adicionado");
    span.textContent = "Adicionado";
    clearTimeout(botao._t);
    botao._t = setTimeout(() => { botao.classList.remove("adicionado"); span.textContent = "Adicionar"; }, 1400);
  }

  /* ------------------------------------------------------------------ */
  /* Explicação "i"                                                      */
  /* ------------------------------------------------------------------ */
  const dialogo = $("info");
  function link(f) {
    if (!f || !f.texto) return "";
    return f.url ? '<a href="' + esc(f.url) + '" target="_blank" rel="noopener">' + esc(f.texto) + "</a>" : esc(f.texto);
  }
  // Quantas unidades de um produto do dia a dia o imposto compraria
  function fraseEquivale(imposto) {
    const preferido = porId.get(CONFIG.unidadeComparacao);
    // Só aparece quando o imposto paga pelo menos uma unidade (ex.: um pacote de arroz)
    if (!preferido || imposto < preferido.preco_final) return "";
    const u = preferido;
    const n = imposto / u.preco_final;
    const qtd = n >= 10 ? Math.floor(n).toLocaleString("pt-BR") : fmtDecimal.format(Math.floor(n * 10) / 10);
    return "Só o imposto deste produto dá para comprar <strong>" + qtd + " " + (qtd === "1" ? esc(u.nome) : esc(u.plural)) + "</strong>.";
  }

  // Detalhe do produto: preço, quanto é imposto e de onde vem cada parte
  function abrirInfo(id) {
    const p = porId.get(id);
    if (!p) return;
    const temDivisao = typeof p.imposto_federal === "number" && typeof p.imposto_estadual === "number";
    const federal = temDivisao ? p.preco_final * p.imposto_federal : 0;
    const estadual = temDivisao ? p.preco_final * p.imposto_estadual : 0;
    const linha = (classe, nome, sub, valor, parte) =>
      '<div class="det-linha"><dt><i class="det-cor ' + classe + '" aria-hidden="true"></i><span>' + nome +
      (sub ? "<small>" + sub + "</small>" : "") + "</span></dt><dd>" + reais(valor) +
      (parte != null ? "<small>" + porcento(parte) + " do preço</small>" : "") + "</dd></div>";
    const equivale = fraseEquivale(p.valor_imposto);
    const html =
      '<div class="det-topo">' +
        '<div class="det-foto' + (p.imagem ? " com-foto" : "") + '">' + fotoHTML(p, true) + "</div>" +
        '<div class="det-titulo">' +
          (p.marca ? '<p class="produto-marca">' + esc(p.marca) + "</p>" : "") +
          '<h2 id="infoTitulo">' + esc(p.nome) + "</h2>" +
          (p.detalhe ? '<p class="det-detalhe">' + esc(p.detalhe) + "</p>" : "") +
          (p.cesta ? '<span class="selo-cesta">Cesta básica</span>' : "") +
        "</div>" +
      "</div>" +
      '<div class="det-precos">' +
        '<div class="det-preco det-sem"><span>Sem imposto</span><strong>' + precoHTML(reais(p.preco_sem_imposto)) + "</strong></div>" +
        '<div class="det-preco det-com"><span>Você paga</span><strong>' + precoHTML(reaisFinal(p.preco_final)) + "</strong></div>" +
      "</div>" +
      '<p class="det-frase">Desse preço, <strong class="vermelho">' + reais(p.valor_imposto) + "</strong> " + (p.valor_imposto < 2 ? "é" : "são") +
        " imposto: <strong>" + porcento(p.percentual_imposto) + "</strong> do que você paga.</p>" +
      '<div class="det-barra" aria-hidden="true">' +
        '<span class="det-cor-produto" style="flex-grow:' + (1 - p.percentual_imposto) + '"></span>' +
        (temDivisao
          ? '<span class="det-cor-federal" style="flex-grow:' + p.imposto_federal + '"></span><span class="det-cor-estadual" style="flex-grow:' + p.imposto_estadual + '"></span>'
          : '<span class="det-cor-federal" style="flex-grow:' + p.percentual_imposto + '"></span>') +
      "</div>" +
      '<dl class="det-partes">' +
        linha("det-cor-produto", "Produto", "o que sobra sem os impostos", p.preco_sem_imposto, null) +
        (temDivisao
          ? linha("det-cor-federal", "Impostos federais", "como IPI, PIS e Cofins", federal, p.imposto_federal) +
            linha("det-cor-estadual", "Imposto estadual", "ICMS de São Paulo", estadual, p.imposto_estadual)
          : linha("det-cor-federal", "Impostos (total)", "federais e estaduais somados", p.valor_imposto, p.percentual_imposto)) +
      "</dl>" +
      (temDivisao ? "" : '<p class="det-nota">Para os alimentos da cesta básica, a fonte só informa o total de impostos, sem separar o federal do estadual.</p>') +
      (equivale ? '<p class="det-equivale">' + equivale + "</p>" : "") +
      (lojaPorId.get(p.loja) && lojaPorId.get(p.loja).explica
        ? '<p class="det-saiba"><a href="' + esc(lojaPorId.get(p.loja).explica.url) + '">' + esc(lojaPorId.get(p.loja).explica.texto) + "</a></p>"
        : "") +
      (p.aviso ? '<p class="info-aviso">' + esc(p.aviso) + "</p>" : "") +
      '<details class="det-como"><summary>Como esse número é calculado</summary>' +
        "<p>Os " + porcento(p.percentual_imposto) + " são uma <strong>estimativa</strong> de todos os impostos embutidos no preço. O número muda de estado para estado.</p>" +
        "<p>O preço sem imposto é uma conta: preço final menos essa estimativa. Não quer dizer que a loja venderia exatamente por esse valor.</p>" +
        '<dl class="info-fontes"><dt>Preço</dt><dd>' + link(p.fonte_preco) + "</dd><dt>Imposto</dt><dd>" + link(p.fonte_percentual) + "</dd>" +
        (p.credito_imagem ? "<dt>Foto</dt><dd>" + link(p.credito_imagem) + "</dd>" : "") + "</dl>" +
        '<p><a href="fontes.html">Ver todas as fontes e a metodologia</a></p>' +
      "</details>";
    $("infoTexto").innerHTML = html;
    $("detalheAdicionar").dataset.adicionar = p.id;
    $("detalheAdicionar").setAttribute("aria-label", "Adicionar " + p.nome + " ao carrinho");
    if (typeof dialogo.showModal === "function") dialogo.showModal();
    dialogo.scrollTop = 0;
  }
  dialogo.addEventListener("click", (e) => {
    if (e.target === dialogo || e.target.closest("[data-fechar-detalhe]")) dialogo.close();
  });

  /* ------------------------------------------------------------------ */
  /* Eventos da vitrine                                                  */
  /* ------------------------------------------------------------------ */
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.revelar) alternarProduto(b.dataset.revelar);
    else if (b.dataset.adicionar) { mudarQuantidade(b.dataset.adicionar, 1); confirmarAdicao(b); }
    else if (b.dataset.info) abrirInfo(b.dataset.info);
    else if (b.id === "carregarMais") {
      const antes = limite;
      limite += POR_PAGINA;
      desenharVitrine();
      const novo = grade.children[antes];
      if (novo) { const alvo = novo.querySelector(".botao-revelar"); if (alvo) alvo.focus({ preventScroll: true }); }
    }
    else if (b.dataset.tirarGrupo) { filtros[b.dataset.tirarGrupo].delete(b.dataset.tirarValor); mudou(); }
    else if ("limparFiltros" in b.dataset) limparTudo();
    else if (b.dataset.trilha === "inicio") limparTudo();
    else if ("departamento" in b.dataset) {
      filtros.setor.clear();
      filtros.tipo.clear();
      todosOsTipos = false;
      if (b.dataset.departamento) filtros.setor.add(b.dataset.departamento);
      mudou();
      $("vitrine").scrollIntoView({ behavior: semMovimento ? "auto" : "smooth", block: "start" });
    }
  });

  $("ordem").innerHTML = Object.keys(ORDENS).map((k) => '<option value="' + k + '">' + ORDENS[k].nome + "</option>").join("");
  $("ordem").addEventListener("change", (e) => { ordem = e.target.value; mudou(); });

  let esperaBusca;
  $("busca").addEventListener("input", (e) => {
    clearTimeout(esperaBusca);
    esperaBusca = setTimeout(() => { termoBusca = e.target.value; mudou(); }, 120);
  });
  $("formBusca").addEventListener("submit", (e) => {
    e.preventDefault();
    clearTimeout(esperaBusca);
    termoBusca = $("busca").value;
    mudou();
    $("busca").blur();
    $("vitrine").scrollIntoView({ behavior: semMovimento ? "auto" : "smooth", block: "start" });
  });

  /* Aviso da cesta básica: abre uma vez por visita */
  const aviso = $("avisoAbertura");
  aviso.addEventListener("click", (e) => { if (e.target === aviso) aviso.close(); });
  let jaViu = false;
  try { jaViu = sessionStorage.getItem("mercado-sem-imposto:aviso") === "1"; } catch (e) { /* modo privado */ }
  if (!jaViu && lojaAtiva === "mercado" && produtos.some((p) => p.cesta) && typeof aviso.showModal === "function") {
    aviso.showModal();
    aviso.addEventListener("close", () => {
      try { sessionStorage.setItem("mercado-sem-imposto:aviso", "1"); } catch (e) { /* modo privado */ }
    }, { once: true });
  }

  /* Troca de loja pelas abas (e pelo endereço #mercado, #automoveis, #tecnologia) */
  window.addEventListener("hashchange", () => trocarLoja(location.hash.slice(1)));

  /* Início */
  prepararLoja();
  ajustarPainel();
  desenharVitrine();
  desenharSacola();
  atualizarChaveGeral();
})();
