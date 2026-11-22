# Site — Escola Pr. José Emílio Emerenciano

Site estático (HTML, CSS e JS puro, sem build). Para publicar, suba a pasta `site/` inteira no Netlify ou na Vercel e aponte o domínio `escolaemerenciano.com.br`.

Para ver localmente: `python3 -m http.server 8765` dentro desta pasta e abra http://localhost:8765

## Páginas

| Arquivo | Página |
|---|---|
| `index.html` | Início |
| `quem-somos.html` | Quem somos (missão, referência, 3 pilares) |
| `historia.html` | Linha do tempo 2000 → hoje |
| `o-que-fazemos.html` | 10 frentes de atuação |
| `metodista-livre.html` | A Escola e a Igreja, igrejas da região, Pr. José Emílio Emerenciano (com submenu no cabeçalho) |
| `monte-santo.html` | Contexto da cidade (IDH) |
| `apadrinhe.html` | Portal de apadrinhamento (galeria + cotas + WhatsApp) |
| `galeria.html` | Fotos com filtros |
| `depoimentos.html` | Depoimentos de alunos e famílias |
| `contato.html` | Canais, formulário → WhatsApp, mapa, PIX |

## Edições comuns

- **Telefones do WhatsApp:** `assets/js/main.js` → objeto `CONTATO` (o número também aparece escrito no rodapé e em `contato.html`).
- **Adicionar ou remover aluno do portal:** coloque a foto (retrato vertical 4:5) em `assets/img/alunos/` e edite a lista `ALUNOS` em `assets/js/apadrinhe.js`. Só o primeiro nome, por privacidade.
- **Cotas preenchidas de um aluno:** no mesmo arquivo, mude `cotas: 0` para o número de cotas já preenchidas (0 a 4). Com `cotas: 4` o card mostra "Apadrinhado" e o modal oferece outra criança; com valores parciais, só as cotas restantes ficam disponíveis.
- **Valor da cota e custo do aluno (~R$ 350):** `VALOR_COTA` e `CUSTO_ALUNO` em `assets/js/apadrinhe.js` e os valores escritos em `index.html` e `apadrinhe.html`.
- **Contadores (458 / 363 / 95):** topo de `apadrinhe.html` e seção de apadrinhamento em `index.html`.
- Cabeçalho e rodapé se repetem em todas as páginas: ao mudar um link, mude em todos os arquivos `.html` (inclusive o `404.html`, que usa caminhos com `/` no início).

## Planilha de formulários (Google Sheets)

Os formulários de apadrinhamento e de contato gravam cada envio na planilha "Contatos Site Emerenciano" antes de abrir o WhatsApp. A URL do Apps Script fica em `assets/js/main.js` → `CONTATO.planilha`. Com o campo vazio, os formulários só abrem o WhatsApp. O script e o passo a passo estão em `../integracao-planilha/`.
