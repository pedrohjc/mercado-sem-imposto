# Pedido: coletar ~300 produtos de supermercado

Copie tudo a partir de "PROMPT" e cole na outra IA. Se for dividir entre várias IAs, dê a cada uma **um ou dois setores** da tabela de cotas (assim ninguém repete produto).

---

## PROMPT

Preciso que você monte uma planilha de produtos de supermercado com **preço real**, copiado de uma loja online. É para um site educativo que mostra quanto do preço é imposto. **Não invente nada.** Se não achar um dado, deixe a célula vazia.

### Loja

- Use **somente** a loja online do **Sonda Supermercados**, loja "delivery": `https://www.sondadelivery.com.br/delivery/`
- Uma loja só, para todos os preços serem comparáveis.
- Colete tudo **no mesmo dia** e anote a data.

### O que coletar

Setor(es) que você vai fazer: **[ESCREVA AQUI, ex.: Mercearia]**

Cotas por setor (total ≈ 300):

| Setor | Qtd. | Exemplos de tipos de produto |
|---|---|---|
| Mercearia | 70 | arroz, feijão, macarrão, molho de tomate, extrato, sardinha/atum, milho/ervilha, farinha de trigo, farinha de mandioca, fubá, açúcar, sal, óleo, azeite, vinagre, café, achocolatado, leite em pó, biscoitos, bolacha, cereal, aveia, temperos, maionese, ketchup |
| Açougue | 20 | carne bovina (patinho, acém, alcatra, carne moída), frango (peito, coxa), linguiça, carne suína, ovos |
| Frios e laticínios | 35 | leite, iogurte, queijo muçarela, presunto, requeijão, manteiga, margarina, creme de leite, leite condensado, salsicha, mortadela |
| Padaria | 15 | pão de forma, bisnaguinha, torrada, bolo pronto, pão de queijo |
| Hortifrúti | 25 | tomate, batata, cebola, alho, banana, maçã, laranja, alface, cenoura, limão (preço por kg ou unidade, como a loja mostrar) |
| Bebidas | 45 | refrigerante, suco, água mineral, energético, cerveja (lata e long neck), vinho, cachaça, vodka |
| Limpeza | 35 | detergente, sabão em pó, sabão líquido, amaciante, água sanitária, desinfetante, esponja, papel higiênico, saco de lixo, limpador multiuso |
| Higiene e beleza | 40 | sabonete, shampoo, condicionador, creme dental, escova de dente, desodorante, absorvente, fralda, papel higiênico, aparelho de barbear, protetor solar |
| Congelados | 15 | lasanha, pizza, nuggets, hambúrguer, batata congelada, sorvete |

Regras:

1. **Marcas conhecidas**, as que o brasileiro médio compra (ex.: Camil, Tio João, Pilão, União, Liza, Nestlé, Sadia, Seara, Coca-Cola, Ypê, OMO, Colgate, Dove). Pode ter **2 ou 3 marcas do mesmo tipo** (ex.: Pilão e 3 Corações), mas nunca o mesmo produto duas vezes.
2. **Só produto com estoque.** Se a página diz "Estoque Indisponível" ou "esgotado", pule.
3. **Unidade simples, não kits nem packs** (uma lata, não "pack com 12").
4. **Preço:** copie exatamente o "Por R$" da página. Se houver promoção ("De R$ X Por R$ Y" ou "% OFF"), use o preço "Por" e marque `em_promocao = sim`.
5. **Link:** a URL tem que abrir a **página do produto** (não a página de busca).
6. **EAN** (código de barras, 13 dígitos): copie se a página mostrar. Se não mostrar, deixe vazio.
7. **NCM** (classificação fiscal, 8 dígitos): só preencha se encontrar numa fonte (ex.: cosmos.bluesoft.com.br, buscando pelo EAN). Coloque a fonte do NCM. Se não achar, deixe vazio. **Não chute NCM.**
8. **cesta_basica = sim** só para: arroz, feijão, café, açúcar, óleo de soja, farinha de trigo, farinha de mandioca, macarrão, leite (fluido e em pó), manteiga, margarina, pão francês, carnes, frango, peixe, ovos, frutas, legumes e verduras. O resto é `nao`.

### Formato da resposta

Responda **só com o CSV**, separado por **ponto e vírgula (;)**, com esta primeira linha exatamente assim:

```
setor;tipo;nome;marca;embalagem;preco;em_promocao;url;ean;ncm;fonte_ncm;cesta_basica;data_coleta
```

Exemplo de linhas:

```
Mercearia;Arroz;Arroz Branco Namorado 5kg;Namorado;5 kg;29,58;sim;https://www.sondadelivery.com.br/delivery/produto/arroz-branco-namorado-5kg/1000036086;;;;sim;2026-11-25
Bebidas;Refrigerante;Refrigerante Coca-Cola Original 2L;Coca-Cola;2 L;14,73;nao;https://www.sondadelivery.com.br/delivery/produto/refrigerante-coca-cola-original-pet-2l/1000007812;;;;nao;2026-11-25
```

- `nome`: como aparece na loja, com marca e tamanho.
- `tipo`: o tipo genérico do produto (Arroz, Refrigerante, Detergente…).
- `embalagem`: peso ou volume ("5 kg", "350 ml", "1 un").
- `preco`: só o número, com vírgula (29,58).
- `data_coleta`: AAAA-MM-DD.

No fim, depois do CSV, escreva uma linha dizendo quantos produtos você pulou por falta de estoque ou de dado.

---

## O que eu (Claude) faço com o resultado

- Junto os CSVs, tiro produtos repetidos e confiro uma amostra dos links e preços.
- Calculo o percentual de imposto de cada produto. A ideia é usar a tabela do IBPT por NCM (a mesma que as notas fiscais usam). Onde não der, uso a estimativa do IBPT para o tipo de produto. Produto sem percentual confiável fica fora do site.
- Coloco tudo no site com setores, busca e paginação, para 300 produtos não pesarem no celular.
