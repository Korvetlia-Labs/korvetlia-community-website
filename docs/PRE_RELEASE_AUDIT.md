# Auditoria pré-release — website do Korvetlia Community

Data: 2026-12-15 · Escopo: auditoria sobre o commit `e37b29d`, sem push/deploy
(alterações preservadas na working tree para revisão do proprietário).

## 1. Estrutura verificada

- Repositório independente (`korvetlia-community-website/`), branch `main`, 18 arquivos commitados,
  remote oficial configurado, árvore limpa no início da auditoria.
- Astro 4 + estático, sem backend/banco/serviço pago. `npm run build` gera `dist/` com **6 páginas**:
  início, funcionalidades, download, documentação, FAQ e contribuir/apoio.

## 2. Páginas auditadas

| Página | Conteúdo conferido |
|---|---|
| Início | Proposta, captura **real** atualizada do Painel (novo gráfico + telas Atividades/Contratos na lateral), comando de instalação verificado |
| Funcionalidades | Módulos reais do software (inclui atividades/contratos/recorrências), sem prometer plataformas não validadas |
| Download | Planilha ODS e instalação via código-fonte; releases apenas como link ao índice oficial (vazio até a primeira release autorizada) |
| Documentação | Links para docs reais do repositório do software (guia, arquitetura, modelo de dados, segurança, roadmap, changelog, licença) |
| FAQ | Respostas alinhadas ao comportamento real (margem≠markup, backup, diferença para o Suite) |
| Contribuir/Apoiar | Guia de contribuição real; **nenhum** link/conta de doação inventado — apoio descrito como voluntário e condicionado a canal oficial do mantenedor |

## 3. Verificações executadas

- **Build**: `npm run build` ✅ 6 páginas em ~1 s; `favicon.svg` e `screenshots/dashboard.png` presentes no `dist/`.
- **Links internos**: varredura do HTML gerado — **nenhum link interno quebrado** (base path `/korvetlia-community-website` resolvido corretamente em todas as rotas).
- **Links externos**: apenas os dois repositórios oficiais e seus arquivos (`LICENSE`, `SECURITY.md`, `docs/*`, `CHANGELOG.md`…) + índice de releases. Nenhum link de doação/pagamento.
- **Acessibilidade/SEO básicos**: `lang="pt-BR"`, meta description, `<title>`, viewport em todas as páginas; única imagem com texto alternativo descritivo; foco visível e contraste da paleta esmeralda no CSS global.
- **Responsividade**: grid fluida (`auto-fit/minmax`), hero com `clamp()`, tabela rolável por largura do contêiner — conferido no CSS; sem teste em dispositivos reais nesta auditoria.
- **Console/erros JS**: site sem JavaScript de aplicação (Astro estático) — nada a executar além do HTML/CSS.

## 4. Identidade visual

- Paleta aplicada integralmente: `#008F65`, `#20C997`, `#A5E6C9` + neutros (`src/styles/global.css`).
- **Logos oficiais ausentes como arquivos** em ambos os projetos (ver auditoria do software):
  o site mantém a assinatura textual “K” provisória e **não** usa nenhum logo simulado.
  Ao receber `logo com tipografia.png`/`logo sem tipografia.png`, aplicar a assinatura completa
  no cabeçalho/hero e o símbolo como favicon/ícone, a partir dos derivados otimizados do projeto de software.

## 5. GitHub Pages e CI/CD

- Workflow `deploy.yml`: YAML válido; Actions fixadas por SHA completo; gatilho em push na `main`/manual.
- Correção desta auditoria: permissões `pages: write`/`id-token: write` **restritas ao job de deploy**
  (o job de build herdava escrita desnecessária) — topo mantém apenas `contents: read`.
- `base: "/korvetlia-community-website"` conferido contra a URL de projeto do GitHub Pages; rotas relativas dos assets estáveis no build.
- **Pré-requisitos externos pendentes**: push do repositório + habilitar **Settings → Pages → Source: GitHub Actions**. Sem isso, o workflow nunca executou — nenhum deploy existe.

## 6. Pendências

1. Logos oficiais (bloqueante para identidade definitiva e favicon final).
2. Push + ativação do GitHub Pages pelo proprietário (autorização expressa necessária).
3. Primeira release do software para o link de releases deixar de ser índice vazio.
4. Teste em dispositivos reais (responsividade/acessibilidade assistiva) — apenas revisão de código/HTML até aqui.

## Adendo de publicação (2026-12-15)

- GitHub Pages **habilitado** via API (`build_type=workflow`): https://korvetlia-community.github.io/korvetlia-community-website/
- A primeira execução do deploy falhou apenas porque o workflow disparou antes da habilitação
  (`configure-pages` recebeu 404); após habilitar, a execução foi re-disparada e acompanhada.
