# APP GECOR — Controle Interno e Gestão de Riscos

Aplicativo web de capacitação sobre controle interno e gerenciamento de riscos, voltado a colaboradores de agência de fomento. Página estática, sem servidor e sem banco de dados: funciona direto no navegador, no computador ou no celular.

## Temas

- **Tipos de risco** — os riscos previstos na Resolução CMN nº 4.557/2017
- **Controles internos** — as cinco frentes da Resolução CMN nº 4.968/2021
- **GIR — Gerenciamento Integrado de Riscos** — estruturas de riscos e de capital, apetite e limites, ciclo de gerenciamento, testes de estresse e governança
- **PRSAC** — Política de Responsabilidade Social, Ambiental e Climática
- **RAS** — Declaração de Apetite por Riscos (Risk Appetite Statement)
- **PLD/FT** — prevenção à lavagem de dinheiro e ao financiamento do terrorismo

## Recursos

- Cards de explicação por tema, com exemplo prático e ponto de atenção
- Vídeos ilustrados narrados, em versão completa e curta
- Slides navegáveis
- Quiz de fixação por tema, com correção imediata e placar
- Glossário de siglas e termos
- Trilha de aprendizagem com marcação de concluído salva no navegador
- Busca geral por cards, vídeos, slides, glossário e normas
- Área de Atualizações com as normas de cada tema: texto oficial incorporado ao app (PDF e texto de leitura) e link para a fonte externa oficial

## Normas de referência

| Norma | Data | Tema |
|---|---|---|
| Resolução CMN nº 4.557 | 23/02/2017 | Estruturas de gerenciamento de riscos e de capital; tipos de risco; GIR; RAS |
| Resolução CMN nº 4.595 | 28/08/2017 | Política de conformidade (compliance) |
| Resolução CMN nº 4.879 | 23/12/2020 | Auditoria interna |
| Resolução CMN nº 4.943 | 15/09/2021 | Riscos social, ambiental e climático |
| Resolução CMN nº 4.945 | 15/09/2021 | PRSAC |
| Resolução BCB nº 139 | 15/09/2021 | Relatório de Riscos e Oportunidades Sociais, Ambientais e Climáticas (GRSAC) |
| Resolução CMN nº 4.968 | 25/11/2021 | Sistemas de controles internos |
| Resolução CMN nº 5.089 | 29/06/2023 | Atualização das estruturas de gerenciamento de riscos e de capital |
| Lei nº 9.613 | 03/03/1998 | Lavagem de dinheiro e financiamento do terrorismo |
| Circular BCB nº 3.978 | 23/01/2020 | Política, procedimentos e controles internos de PLD/FT |
| Carta-Circular BCB nº 4.001 | 29/01/2020 | Operações e situações com indícios de PLD/FT |
| Resolução BCB nº 44 | 24/11/2020 | Sanções do Conselho de Segurança da ONU e indisponibilidade de ativos |
| Resolução Conjunta BCB/CMN nº 6 | 23/05/2023 | Compartilhamento de dados e informações sobre indícios de fraudes |

## Paleta de cores — Krono (60/30/10)

- **Verde Cofre** `#11322B` — 60%, cor principal
- **Gelo Mineral** `#E3EBE7` — 30%, fundo claro e texto sobre o verde
- **Ouro Rendimento** `#D4A845` — 10%, destaques

## Como abrir localmente

Abra o arquivo `index.html` no navegador. Para os vídeos e os textos das normas carregarem sem restrições, sirva a pasta com um servidor local simples:

```bash
python3 -m http.server 8000
```

Depois acesse `http://localhost:8000`.

## Como publicar no GitHub Pages

1. Crie um repositório no GitHub e envie o conteúdo desta pasta (`index.html`, `assets/`, `README.md` e `.gitignore`) para a branch `main`.
2. No repositório, abra **Settings → Pages**.
3. Em **Build and deployment**, escolha **Deploy from a branch**, branch `main` e pasta raiz (`/ (root)`).
4. Salve. O GitHub mostra o endereço público do app em alguns minutos.

## Estrutura

```
index.html   página única do app (HTML, CSS e JavaScript)
assets/      vídeos, pôsteres, PDFs e textos das normas, favicon e imagem de compartilhamento
```
