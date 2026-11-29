# Mercado Sem Imposto

Site estático e educativo: uma "loja" que mostra o preço dos produtos sem imposto. Ao tocar em **Ver com imposto**, o preço sobe até o valor real e aparece quanto dele é imposto.

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | A loja |
| `style.css` | Visual |
| `app.js` | Lógica (cálculo, animação, carrinho) |
| `produtos.js` | **Os produtos do Mercado e a configuração do site** (lojas, setores, destaques) |
| `produtos-automoveis.js` | Carros e motos (Tabela FIPE, 0 km) |
| `produtos-tecnologia.js` | Eletrônicos e eletrodomésticos (Americanas) |
| `fontes.html` | Página "Fontes e metodologia" (montada a partir de `produtos.js`) |
| `carros.html` | Página "Por que carro paga tanto imposto?" (números puxados dos produtos) |
| `imagens/` | Fotos enviadas à mão (BMW X1, Jeep Commander, Chevrolet Onix, Honda Bros 160, Biz e PCX 160) |

## As três lojas

O site tem três abas: **Mercado**, **Automóveis** e **Tecnologia**. Cada uma tem departamentos, filtros e destaques próprios, e o carrinho é um só. O endereço muda com a aba (`#mercado`, `#automoveis`, `#tecnologia`), então dá para mandar o link direto de uma loja.

As abas, os departamentos e os destaques de cada loja ficam em `CONFIG.lojas`, no começo de `produtos.js`. Cada produto diz a qual loja pertence no campo `loja` (sem esse campo, vai para o Mercado).

## Depois de mudar algum arquivo

No `index.html` e no `fontes.html`, os arquivos aparecem com um número de versão no fim (ex.: `app.js?v=20261129b`). Quando mudar algum deles, troque esse número (pode ser a data do dia). Assim o navegador de quem já visitou o site baixa a versão nova em vez de mostrar a antiga guardada.

## Como editar os produtos

Abra `produtos.js`. Cada produto tem `preco_final` e `percentual_imposto` (48,8% = `0.488`).

- O preço sem imposto é calculado sozinho: `preco_final × (1 − percentual_imposto)`.
- Produto com `preco_final: null` (ou sem percentual) **não aparece** no site.
- `categoria` é o setor do mercado (Mercearia, Açougue…). A ordem dos setores fica em `CONFIG.setores`.
- `cesta: true` mostra a etiqueta "Cesta básica" no produto.
- `aviso` é o texto extra que aparece no "i" do produto.
- A vitrine funciona como loja online: filtros (departamento, tipo, marca, preço, imposto, ofertas), ordenação e 24 produtos por vez com "Carregar mais". Para mudar o número, troque `POR_PAGINA` em `app.js`. Os filtros saem sozinhos dos campos `categoria`, `tipo`, `marca`, `promocao` e `cesta`.
- Percentuais: a maioria vem da tabela "De Olho no Imposto" do IBPT (São Paulo, versão 26.2.B), pelo código fiscal (NCM) do tipo de produto. Os alimentos da cesta básica usam a estimativa do IBPT para alimentos básicos (10,4%; óleo, 18,8%). Detalhes em `fontes.html`.
- `imagem` é o endereço da foto do produto na loja do Sonda (o site não guarda as fotos, só aponta para elas). Se a foto não carregar, aparece o desenho do campo `icone`.
- Produtos que não são de mercado (PS5, carro, celulares…) estão guardados em `produtos-guardados.js`, que o site não carrega.

## Ver no computador

Dá para abrir o `index.html` direto no navegador (duplo clique).

## Publicar no GitHub Pages

1. Crie uma conta em github.com (se não tiver).
2. Clique em **New repository**. Nome: `mercado-sem-imposto`. Marque **Public**. Clique em **Create repository**.
3. Na página do repositório, clique em **uploading an existing file** e arraste todos os arquivos desta pasta. Clique em **Commit changes**.
4. Vá em **Settings → Pages**. Em **Branch**, escolha `main` e a pasta `/ (root)`. Clique em **Save**.
5. Espere 1 ou 2 minutos. O site fica em `https://SEU-USUARIO.github.io/mercado-sem-imposto/`.

Para atualizar depois: abra o arquivo no GitHub, clique no lápis, edite e salve (**Commit changes**). O site atualiza sozinho em 1 ou 2 minutos.

## Prévia do link (WhatsApp/Instagram)

Coloque na pasta uma imagem `og-image.png` de 1200×630 px. Depois de publicar, troque no `index.html` o `content="og-image.png"` pelo endereço completo, por exemplo `https://SEU-USUARIO.github.io/mercado-sem-imposto/og-image.png`.
