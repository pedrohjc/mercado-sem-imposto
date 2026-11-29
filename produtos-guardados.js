/* Produtos GUARDADOS para usar depois (eletrônicos, carro, celulares, contas).
   Este arquivo NÃO é carregado pelo site. Para usar um produto, copie o bloco dele para produtos.js.
   Atenção: as constantes AVISO_CESTA_2027 e URL_DIEESE abaixo são só desta cópia. */

/* =====================================================================
   PRODUTOS — edite só este arquivo para mudar o que aparece no site.

   Cada produto:
     id                  identificador único, sem espaço (ex.: "ps5")
     nome                nome que aparece no card
     detalhe             linha pequena abaixo do nome (tamanho, versão…)
     categoria           pílula de filtro no topo (ex.: "Games")
     secao               "destaques" (topo da página) ou "cesta" (seção Cesta básica)
     icone               nome do desenho (veja a lista ICONES em app.js)
     preco_final         preço que você paga, em reais (número). null = escondido
     percentual_imposto  carga tributária estimada, de 0 a 1 (48,8% = 0.488). null = escondido
     fonte_preco         { texto, url } de onde veio o preço
     fonte_percentual    { texto, url } de onde veio o percentual
     data_coleta         "AAAA-MM-DD"
     aviso               (opcional) texto extra do botão "i" deste produto
     plural              como o produto aparece na frase do carrinho ("8 latas de cerveja")

   O preço SEM imposto NÃO é digitado: o site calcula
     preco_sem_imposto = preco_final × (1 − percentual_imposto)
   ===================================================================== */

const CONFIG_ANTIGO = {
  nomeLoja: "Mercado Sem Imposto",
  coleta: "Preços coletados em novembro de 2026",
  // produto usado na frase do carrinho: "Só de imposto, dá X GTA 6"
  unidadeComparacao: "gta6",
};

const AVISO_CESTA_2027 =
  "Em 2027 este item entra na Cesta Básica Nacional, com alíquota zero dos novos impostos " +
  "(CBS e IBS, Lei Complementar 214/2025). Mas o ICMS estadual só sai de vez em 2033, " +
  "e parte do imposto continua embutida no frete, na energia e na embalagem.";

// Banco de dados de preços médios do DIEESE (escolha São Paulo, "Preço médio" e o mês)
const URL_DIEESE = "https://www.dieese.org.br/cesta/";

const PRODUTOS_GUARDADOS = [
  /* ---------------------------- DESTAQUES ---------------------------- */
  {
    id: "ps5",
    plural: "PS5",
    nome: "PlayStation 5",
    detalhe: "Com leitor de disco",
    categoria: "Games",
    secao: "destaques",
    icone: "console",
    preco_final: 5099.9,
    percentual_imposto: 0.488,
    fonte_preco: {
      texto: "Preço oficial sugerido no Brasil, em vigor desde 02/04/2026 (GameVicio)",
      url: "https://gamevicio.com/ofertas/preco-ps5",
    },
    fonte_percentual: {
      texto: "Estimativa baseada no IBPT para console de videogame (Numerando)",
      url: "https://www.numerando.com.br/anatomia-preco/videogame",
    },
    data_coleta: "2026-11-25",
  },
  {
    id: "ps5-digital",
    plural: "PS5 Digital",
    nome: "PlayStation 5",
    detalhe: "Edição Digital",
    categoria: "Games",
    secao: "destaques",
    icone: "console-digital",
    preco_final: 4599.9,
    percentual_imposto: 0.488,
    fonte_preco: {
      texto: "Preço oficial sugerido no Brasil, em vigor desde 02/04/2026 (GameVicio)",
      url: "https://gamevicio.com/ofertas/preco-ps5",
    },
    fonte_percentual: {
      texto: "Estimativa baseada no IBPT para console de videogame (Numerando)",
      url: "https://www.numerando.com.br/anatomia-preco/videogame",
    },
    data_coleta: "2026-11-25",
  },
  {
    id: "gta6",
    plural: "GTA 6",
    nome: "GTA 6",
    detalhe: "Edição Standard, PS5",
    categoria: "Games",
    secao: "destaques",
    icone: "jogo",
    preco_final: 449.9,
    percentual_imposto: 0.439,
    fonte_preco: {
      texto: "Preço na PlayStation Store Brasil (Exame, “Qual é o preço de GTA 6 no Brasil”)",
      url: "", // PREENCHER: link da matéria da Exame
    },
    fonte_percentual: {
      texto: "Estimativa baseada no IBPT para jogo de videogame (Numerando)",
      url: "https://www.numerando.com.br/anatomia-preco/jogo-videogame",
    },
    data_coleta: "2026-11-25",
  },
  {
    id: "carro",
    plural: "carros zero",
    nome: "Carro zero mais barato",
    detalhe: "Citroën C3 Live 1.0",
    categoria: "Veículos",
    secao: "destaques",
    icone: "carro",
    preco_final: 75990,
    percentual_imposto: 0.245,
    fonte_preco: {
      texto: "DOL, ranking dos 10 carros mais baratos de 2026 (atualizado em 02/08/2026)",
      url: "", // PREENCHER: link da matéria do DOL
    },
    fonte_percentual: {
      texto: "Estimativa baseada no IBPT para carro popular novo (Numerando)",
      url: "https://www.numerando.com.br/anatomia-preco/carro-popular-novo",
    },
    data_coleta: "2026-11-25",
  },


  /* ------------------------- OUTROS PRODUTOS ------------------------- */
  {
    id: "iphone",
    plural: "iPhones 17",
    nome: "iPhone 17",
    detalhe: "256 GB",
    categoria: "Celulares",
    secao: "destaques",
    icone: "celular",
    preco_final: 8299,
    percentual_imposto: 0.482,
    fonte_preco: {
      texto: "Preço na loja oficial da Apple Brasil em 14/09/2026 (TI Especialistas)",
      url: "https://www.tiespecialistas.com.br/iphone-17-oficial-especificacoes-precos-brasil/",
    },
    fonte_percentual: {
      texto: "Estimativa baseada no IBPT para smartphone importado (Numerando)",
      url: "https://www.numerando.com.br/anatomia-preco/smartphone-importado",
    },
    data_coleta: "2026-11-25",
  },
  {
    id: "android",
    plural: "Galaxy A07",
    nome: "Samsung Galaxy A07",
    detalhe: "128 GB, o celular mais vendido do Brasil em 2026",
    categoria: "Celulares",
    secao: "destaques",
    icone: "celular",
    preco_final: 742,
    percentual_imposto: 0.4,
    fonte_preco: {
      texto: "Menor preço no varejo, lista de outubro/2026 (TechTudo). Mais vendido no 1º semestre segundo a Counterpoint",
      url: "https://www.techtudo.com.br/listas/2026/10/esses-sao-os-celulares-da-samsung-mais-vendidos-no-mercado-livre-edqualcomprarmb.ghtml",
    },
    fonte_percentual: {
      texto: "Estimativa baseada no IBPT para smartphone nacional (Numerando)",
      url: "https://www.numerando.com.br/anatomia-preco/smartphone",
    },
    data_coleta: "2026-11-25",
  },
  {
    id: "luz",
    plural: "contas de luz de R$ 100",
    nome: "Conta de luz",
    detalhe: "Uma conta de R$ 100",
    categoria: "Casa",
    secao: "destaques",
    icone: "luz",
    preco_final: 100,
    percentual_imposto: 0.336,
    fonte_preco: {
      texto: "Valor de exemplo (conta residencial de R$ 100)",
      url: "",
    },
    fonte_percentual: {
      texto: "Estimativa baseada no IBPT para conta de energia elétrica residencial (Numerando)",
      url: "https://www.numerando.com.br/anatomia-preco/energia-eletrica",
    },
    data_coleta: "2026-11-25",
  },
  {
    id: "gasolina",
    plural: "litros de gasolina",
    nome: "Gasolina",
    detalhe: "1 litro",
    categoria: "Combustível",
    secao: "destaques",
    icone: "gasolina",
    preco_final: 6.47,
    percentual_imposto: 0.427,
    fonte_preco: {
      texto: "Preço médio da gasolina comum no Brasil, semana de 1 a 7/11/2026 (ANP, Síntese Semanal 45/2026)",
      url: "https://www.gov.br/anp/pt-br/assuntos/precos-e-defesa-da-concorrencia/precos/arq-sintese-semanal/2026/sintese-precos-45.pdf",
    },
    fonte_percentual: {
      texto: "Estimativa baseada no IBPT para gasolina comum (Numerando)",
      url: "https://www.numerando.com.br/anatomia-preco/gasolina",
    },
    data_coleta: "2026-11-25",
  },
  {
    id: "refrigerante",
    plural: "refrigerantes de 2 litros",
    nome: "Refrigerante",
    detalhe: "Garrafa de 2 litros",
    categoria: "Bebidas",
    secao: "destaques",
    icone: "refrigerante",
    preco_final: 9.9,
    percentual_imposto: 0.385,
    fonte_preco: {
      texto: "Preço de referência do Numerando para refrigerante de cola 2 L",
      url: "https://www.numerando.com.br/anatomia-preco/refrigerante-2l",
    },
    fonte_percentual: {
      texto: "Estimativa baseada no IBPT para refrigerante 2 L (Numerando)",
      url: "https://www.numerando.com.br/anatomia-preco/refrigerante-2l",
    },
    data_coleta: "2026-11-25",
  },
  {
    id: "cerveja",
    plural: "latas de cerveja",
    nome: "Cerveja",
    detalhe: "Lata de 350 ml",
    categoria: "Bebidas",
    secao: "destaques",
    icone: "cerveja",
    preco_final: 3.9,
    percentual_imposto: 0.463,
    fonte_preco: {
      texto: "Preço de referência do Numerando para cerveja pilsen em lata",
      url: "https://www.numerando.com.br/anatomia-preco/cerveja-lata",
    },
    fonte_percentual: {
      texto: "Estimativa baseada no IBPT para cerveja em lata (Numerando)",
      url: "https://www.numerando.com.br/anatomia-preco/cerveja-lata",
    },
    data_coleta: "2026-11-25",
  },
  {
    id: "shampoo",
    plural: "shampoos",
    nome: "Shampoo",
    detalhe: "Frasco de 400 ml",
    categoria: "Higiene",
    secao: "destaques",
    icone: "shampoo",
    preco_final: 24.9,
    percentual_imposto: 0.402,
    fonte_preco: {
      texto: "Preço de referência do Numerando para shampoo 400 ml",
      url: "https://www.numerando.com.br/anatomia-preco/shampoo",
    },
    fonte_percentual: {
      texto: "Estimativa baseada no IBPT para shampoo (Numerando)",
      url: "https://www.numerando.com.br/anatomia-preco/shampoo",
    },
    data_coleta: "2026-11-25",
  },

  /* ---------------------------- CESTA BÁSICA ----------------------------
     Preços: preço médio em São Paulo, outubro/2026, banco de dados do DIEESE
     (dieese.org.br/cesta → São Paulo → Preço médio). O DIEESE informa o preço
     por kg ou por litro; quando o pacote é diferente, a conta está no comentário. */
  {
    id: "arroz",
    plural: "pacotes de arroz de 5 kg",
    nome: "Arroz",
    detalhe: "Pacote de 5 kg",
    categoria: "Cesta básica",
    secao: "cesta",
    icone: "arroz",
    preco_final: 24.3, // R$ 4,86 o kg × 5
    percentual_imposto: 0.104,
    fonte_preco: { texto: "DIEESE: arroz agulhinha a R$ 4,86 o kg em São Paulo, outubro/2026 (× 5 kg)", url: URL_DIEESE },
    fonte_percentual: { texto: "Estimativa baseada no IBPT para arroz 5 kg (Numerando)", url: "https://www.numerando.com.br/anatomia-preco/arroz-5kg" },
    data_coleta: "2026-11-25",
    aviso: AVISO_CESTA_2027,
  },
  {
    id: "feijao",
    plural: "kg de feijão",
    nome: "Feijão carioca",
    detalhe: "Pacote de 1 kg",
    categoria: "Cesta básica",
    secao: "cesta",
    icone: "feijao",
    preco_final: 9.29,
    percentual_imposto: 0.104,
    fonte_preco: { texto: "DIEESE: feijão carioca a R$ 9,29 o kg em São Paulo, outubro/2026", url: URL_DIEESE },
    fonte_percentual: { texto: "Estimativa baseada no IBPT para feijão 1 kg (Numerando)", url: "https://www.numerando.com.br/anatomia-preco/feijao-1kg" },
    data_coleta: "2026-11-25",
    aviso: AVISO_CESTA_2027,
  },
  {
    id: "carne",
    plural: "kg de carne",
    nome: "Carne bovina",
    detalhe: "1 kg de carne de primeira",
    categoria: "Cesta básica",
    secao: "cesta",
    icone: "carne",
    preco_final: 57.97,
    percentual_imposto: 0.104,
    fonte_preco: { texto: "DIEESE: carne bovina de primeira a R$ 57,97 o kg em São Paulo, outubro/2026", url: URL_DIEESE },
    fonte_percentual: { texto: "Estimativa baseada no IBPT para carne bovina 1 kg (Numerando)", url: "https://www.numerando.com.br/anatomia-preco/carne-bovina-1kg" },
    data_coleta: "2026-11-25",
    aviso: AVISO_CESTA_2027,
  },
  {
    id: "cafe",
    plural: "pacotes de café",
    nome: "Café em pó",
    detalhe: "Pacote de 500 g",
    categoria: "Cesta básica",
    secao: "cesta",
    icone: "cafe",
    preco_final: 29.07, // R$ 58,14 o kg ÷ 2
    percentual_imposto: 0.104,
    fonte_preco: { texto: "DIEESE: café em pó a R$ 58,14 o kg em São Paulo, outubro/2026 (metade para 500 g)", url: URL_DIEESE },
    fonte_percentual: { texto: "Estimativa baseada no IBPT para café 500 g (Numerando)", url: "https://www.numerando.com.br/anatomia-preco/cafe-500g" },
    data_coleta: "2026-11-25",
    aviso: AVISO_CESTA_2027,
  },
  {
    id: "leite",
    plural: "litros de leite",
    nome: "Leite integral",
    detalhe: "1 litro",
    categoria: "Cesta básica",
    secao: "cesta",
    icone: "leite",
    preco_final: 7.28,
    percentual_imposto: 0.104,
    fonte_preco: { texto: "DIEESE: leite integral a R$ 7,28 o litro em São Paulo, outubro/2026", url: URL_DIEESE },
    fonte_percentual: { texto: "Estimativa baseada no IBPT para leite 1 L (Numerando)", url: "https://www.numerando.com.br/anatomia-preco/leite-1l" },
    data_coleta: "2026-11-25",
    aviso: AVISO_CESTA_2027,
  },
  {
    id: "pao",
    plural: "kg de pão francês",
    nome: "Pão francês",
    detalhe: "1 kg",
    categoria: "Cesta básica",
    secao: "cesta",
    icone: "pao",
    preco_final: 20.12,
    percentual_imposto: 0.104,
    fonte_preco: { texto: "DIEESE: pão francês a R$ 20,12 o kg em São Paulo, outubro/2026", url: URL_DIEESE },
    fonte_percentual: { texto: "Estimativa baseada no IBPT para pão francês (Numerando)", url: "https://www.numerando.com.br/anatomia-preco/pao-frances" },
    data_coleta: "2026-11-25",
    aviso: AVISO_CESTA_2027,
  },
];
