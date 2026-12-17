# Korvetlia Community — Website

Site oficial do **Korvetlia Community** (software livre de gestão empresarial, MIT).
Tecnologia: **Astro** (site estático, sem backend) publicado no **GitHub Pages**.

- Repositório do software: https://github.com/Korvetlia-Labs/korvetlia-community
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

**URL publicada:** https://korvetlia-labs.github.io/korvetlia-community-website/
(Pages habilitado com fonte **GitHub Actions**; `base` do Astro = `/korvetlia-community-website`.)

## Identidade visual

Verde Esmeralda Metálico: `#008F65` · `#20C997` · `#A5E6C9` (ver `src/styles/global.css`).
Os arquivos oficiais de marca do projeto devem ser colocados pelo proprietário em
`korvetlia-community/assets/brand/original/` no repositório do **software**; este site usa
assinatura textual provisória (não substitui os logos oficiais).

## Licença

MIT — veja [`LICENSE`](LICENSE). © 2026 Korvetlia Community contributors.

---

### ☕ Apoie meus projetos

Gostou do meu trabalho? Sua contribuição ajuda a manter e desenvolver softwares, aplicativos, ferramentas digitais e projetos open source.

<a href="https://www.buymeacoffee.com/jonathandebrito" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" style="height: 60px !important;width: 217px !important;" ></a>

<a href="https://botapix.com/s/jonathandebrito" target="_blank"><img src="./support/pix.png" alt="Apoie com um Pix" style="height: 60px !important; width: 217px !important;" ></a>
