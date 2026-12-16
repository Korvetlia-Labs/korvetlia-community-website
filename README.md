# Korvetlia Community — Website

Site oficial do **Korvetlia Community** (software livre de gestão empresarial, MIT).
Tecnologia: **Astro** (site estático, sem backend) publicado no **GitHub Pages**.

- Repositório do software: https://github.com/Korvetlia-Community/korvetlia-community
- Este repositório é **independente** do software (Git, histórico e workflow próprios).

## Desenvolvimento

```bash
npm install
npm run dev      # servidor local
npm run build    # gera dist/
npm run preview  # pré-visualiza o build
```

## Publicação

Push na `main` publica via GitHub Actions (`.github/workflows/deploy.yml`, Actions fixadas por SHA).

**URL publicada:** https://korvetlia-community.github.io/korvetlia-community-website/
(Pages habilitado com fonte **GitHub Actions**; `base` do Astro = `/korvetlia-community-website`.)

## Identidade visual

Verde Esmeralda Metálico: `#008F65` · `#20C997` · `#A5E6C9` (ver `src/styles/global.css`).
Os arquivos oficiais de marca do projeto devem ser colocados pelo proprietário em
`korvetlia-community/assets/brand/original/` no repositório do **software**; este site usa
assinatura textual provisória (não substitui os logos oficiais).

## Licença

MIT — veja [`LICENSE`](LICENSE). © 2026 Korvetlia Community contributors.
