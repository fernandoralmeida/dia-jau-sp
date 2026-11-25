# Ambulante Jahu

Páginas em **HTML, CSS e JavaScript puros** para preencher e imprimir os documentos de licença de **comércio ambulante** da Prefeitura do Município de Jahu (SP):

- **Termo de Responsabilidade** (2 páginas)
- **Requerimento** (Novo Ambulante / Renovação)
- **D.I.A.** – Documento de Identificação do Ambulante (frente e verso)

Os dados que se repetem entre os documentos são digitados **uma única vez**, no Termo, e replicados automaticamente no Requerimento e no D.I.A.

> Projeto independente, sem vínculo oficial com a Prefeitura de Jahu. O brasão, os logotipos (Prefeitura, SEDEMPI e "Jahu – Cuidando do nosso povo") e os textos legais pertencem aos seus respectivos titulares.

---

## Funcionalidades

- Visual de documento: as páginas rolam verticalmente como em um editor de texto, cada uma no tamanho A4.
- Preenchimento direto sobre o documento, com máscaras para CPF, CNPJ, telefone e UF.
- **Espelhamento automático** dos dados do titular no Requerimento (campos somente leitura).
- Campos exclusivos do Requerimento: D.I.A., Novo/Renovação, especificação do ramo, tipo de instalação, dados do veículo, dias e horário de trabalho.
- **Buscar CNPJ** (opcional) via [ReceitaWS](https://receitaws.com.br/) para preencher nome, endereço, contatos e ramo de atividade.
- **D.I.A.** montado apenas com HTML/CSS (grid), sem usar a imagem original como fundo. O verso tem o mesmo tamanho da frente.
- Botão **Carregar do Termo** no D.I.A. para puxar os dados já preenchidos.
- Botões **Imprimir** e **Limpar** em todas as páginas.
- Data de emissão e data do Termo geradas automaticamente (editáveis).

## Estrutura

```
.
├── index.html     # Termo de Responsabilidade + Requerimento
├── style.css      # navbar, páginas A4 e impressão (Termo/Requerimento)
├── app.js         # tabelas, espelhamento, máscaras, CNPJ, imprimir/limpar
├── dia.html       # D.I.A. (frente e verso)
├── dia.css        # cartão 210 x 148 mm e impressão em A4 retrato
├── dia.js         # carga dos dados, máscaras, imprimir/limpar
├── brasao.png     # cabeçalho (brasão + nome da Prefeitura) do Termo/Requerimento
└── img/           # logotipos e QR codes usados no D.I.A.
```

## Como usar

Não há build nem dependências. Basta servir os arquivos como site estático:

1. Clone o repositório:
   ```bash
   git clone https://github.com/<seu-usuario>/<seu-repositorio>.git
   cd <seu-repositorio>
   ```
2. Abra o `index.html` no navegador, ou sirva a pasta com qualquer servidor estático, por exemplo:
   ```bash
   python3 -m http.server 8080
   # http://localhost:8080
   ```
3. Preencha o **Termo de Responsabilidade**. O Requerimento é completado sozinho; adicione apenas os campos complementares.
4. Abra o **DIA** pela navbar. Os dados do Termo são carregados automaticamente (ou use **Carregar do Termo**).
5. Clique em **Imprimir**.

## Impressão

Na janela de impressão do navegador, use:

| Opção | Valor |
|---|---|
| Papel | A4 |
| Margens | Nenhuma |
| Escala | 100% (não use "Ajustar à página") |
| Gráficos de plano de fundo | Ativado (necessário para o verde e o laranja do D.I.A.) |

- **Termo e Requerimento:** uma folha A4 por página (Termo p. 1, Termo p. 2, Requerimento).
- **D.I.A.:** A4 retrato, **frente na página 1 e verso na página 2**, cada lado com a largura total da folha (210 mm) e proporção 210 × 148 mm mantida, sem distorção, pronto para plastificar.

Algumas impressoras não imprimem os últimos milímetros da borda da folha. Se isso cortar o D.I.A., reduza o tamanho do cartão em `dia.css` mantendo a proporção.

## Dados e privacidade

- Nenhum dado é enviado a servidor próprio; tudo roda no navegador.
- Para levar os dados do Termo ao D.I.A., o `app.js` guarda os campos em `localStorage` (chave `ambulante`). Isso funciona apenas no mesmo navegador e no mesmo endereço (origem). O botão **Limpar** apaga os campos e atualiza esse registro. Para não guardar nada, remova o bloco "hand-off" do `app.js`.
- A única chamada externa é a consulta de CNPJ à ReceitaWS (JSONP), disparada somente ao clicar em **Buscar**. A API pública possui limite de requisições; se falhar, preencha manualmente.

## Personalização

- **Textos e cláusulas:** `index.html` (Termo) e `dia.html` (verso do D.I.A.).
- **Campos das tabelas:** listas `TITULAR` e `AUX` no início do `app.js`.
- **Cores e tamanhos do D.I.A.:** variáveis `--verde` e `--laranja` e as medidas em `mm` no `dia.css`.
- **Mapeamento Termo → D.I.A.:** objeto `MAP` no `dia.js`.

## Tecnologias

HTML5, CSS3 (grid, flexbox, `@page`/`@media print`) e JavaScript (ES6+), sem frameworks.

## Licença

A definir pelo autor. Os logotipos e textos oficiais não estão cobertos por qualquer licença deste repositório.
