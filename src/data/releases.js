// SPDX-License-Identifier: MIT
// Dados da release atual e histórico. Ao publicar uma release nova, atualize
// apenas este arquivo (a página de download é gerada a partir dele).
export const REPO = "https://github.com/Korvetlia-Labs/korvetlia-community";

export const current = {
  tag: "v0.8.0",
  version: "0.8.0",
  downloads: [
    {
      group: "Linux · x86_64",
      links: [
        ["Executável", "korvetlia-community-linux-x86_64"],
        ["AppImage", "korvetlia-community-0.8.0-linux-x86_64.AppImage"],
        ["DEB", "korvetlia-community-0.8.0-linux-x86_64.deb"],
        ["RPM", "korvetlia-community-0.8.0-linux-x86_64.rpm"],
        ["TAR.GZ", "korvetlia-community-0.8.0-linux-x86_64.tar.gz"],
      ],
    },
    {
      group: "Linux · ARM64",
      links: [
        ["Executável", "korvetlia-community-linux-arm64"],
        ["AppImage", "korvetlia-community-0.8.0-linux-arm64.AppImage"],
        ["DEB", "korvetlia-community-0.8.0-linux-arm64.deb"],
        ["RPM", "korvetlia-community-0.8.0-linux-arm64.rpm"],
        ["TAR.GZ", "korvetlia-community-0.8.0-linux-arm64.tar.gz"],
      ],
    },
    {
      group: "Windows · x64",
      links: [
        ["Instalador EXE", "korvetlia-community-0.8.0-windows-x64-setup.exe"],
        ["ZIP portátil", "korvetlia-community-0.8.0-windows-x64.zip"],
      ],
    },
    {
      group: "Windows · ARM64",
      links: [["ZIP portátil (build nativo)", "korvetlia-community-0.8.0-windows-arm64.zip"]],
    },
    {
      group: "macOS · Apple Silicon (ARM64)",
      links: [
        ["DMG", "korvetlia-community-0.8.0-macos-arm64.dmg"],
        ["PKG", "korvetlia-community-0.8.0-macos-arm64.pkg"],
        ["ZIP", "korvetlia-community-0.8.0-macos-arm64.zip"],
      ],
    },
    {
      group: "macOS · Intel (x86_64)",
      links: [
        ["DMG", "korvetlia-community-0.8.0-macos-x86_64.dmg"],
        ["PKG", "korvetlia-community-0.8.0-macos-x86_64.pkg"],
        ["ZIP", "korvetlia-community-0.8.0-macos-x86_64.zip"],
      ],
    },
    {
      group: "macOS · Universal2",
      links: [
        ["DMG", "korvetlia-community-0.8.0-macos-universal2.dmg"],
        ["PKG", "korvetlia-community-0.8.0-macos-universal2.pkg"],
        ["ZIP", "korvetlia-community-0.8.0-macos-universal2.zip"],
      ],
    },
    {
      group: "Android",
      links: [
        ["APK release assinado (instalação direta)", "korvetlia-community-0.8.0-android-release.apk"],
        ["AAB assinado (Google Play)", "korvetlia-community-0.8.0-android.aab"],
      ],
    },
    {
      group: "iOS · ARM64 (IPA não assinado — NÃO instalável em iPhone/iPad)",
      links: [["IPA não assinado (evidência de build)", "korvetlia-community-0.8.0-ios-arm64-unsigned.ipa"]],
    },
    {
      group: "Qualquer sistema com LibreOffice/Excel",
      links: [
        ["Planilha ODS", "korvetlia-community.ods"],
        ["XLSX", "korvetlia-community.xlsx"],
      ],
    },
    {
      group: "Python",
      links: [
        ["Wheel", "korvetlia_community-0.8.0-py3-none-any.whl"],
        ["sdist", "korvetlia_community-0.8.0.tar.gz"],
      ],
    },
    {
      group: "Integridade",
      links: [
        ["SBOM CycloneDX", "sbom.cdx.json"],
        ["SHA256SUMS.txt", "SHA256SUMS.txt"],
      ],
    },
  ],
  platforms: [
    ["Linux x86_64", "Sim — v0.8.0", "Executável, AppImage, DEB, RPM e TAR.GZ (smoke com janela real no Xvfb; AppImage/onefile/TAR.GZ validados com schema 11 e integridade ok)"],
    ["Linux ARM64", "Sim — v0.8.0", "Executável, AppImage, DEB, RPM e TAR.GZ (smoke com janela real no runner ARM64; schema 11)"],
    ["Windows x64", "Sim — v0.8.0", "Instalador EXE e ZIP portátil (sem Authenticode; SmartScreen pode avisar — use “Mais informações → Executar assim mesmo”)"],
    ["Windows ARM64", "Sim — v0.8.0", "ZIP nativo (SDL2/GLEW/Kivy compilados ARM64; smoke --check nativo schema 11; interface em desktop ARM64 físico ainda não validada)"],
    ["macOS ARM64", "Sim — v0.8.0", "DMG, PKG e ZIP (.app assinado ad-hoc, versão 0.8.0; sem notarização)"],
    ["macOS Intel", "Sim — v0.8.0", "DMG, PKG e ZIP (.app assinado ad-hoc, versão 0.8.0; sem notarização)"],
    ["macOS Universal2", "Sim — v0.8.0", "DMG, PKG e ZIP com todas as fatias Mach-O universais verificadas (versão 0.8.0)"],
    ["Android", "Sim — v0.8.0", "APK release assinado (instalação direta) e AAB assinado (Google Play); chave própria de release, testado no emulador API 33 com banco schema 11"],
    ["iOS", "Parcial", "IPA ARM64 não assinado publicado (evidência de build 0.8.0; não instalável). Instalação real exige conta/certificado/perfil Apple do proprietário; alternativas gratuitas em docs/IOS_BUILD.md"],
    ["Planilha (qualquer sistema com LibreOffice)", "Sim", "ODS principal + XLSX, sem macros"],
  ],
};

export const history = [
  { tag: "v0.8.0", date: "2026-12-24", note: "campos personalizados, atendimento (chamados e interações), automações locais, notificações offline, agenda integrada, orçamento gerencial, exportação ampliada, logo oficial com tipografia e builds multiplataforma validados" },

  { tag: "v0.7.0", date: "2026-12-24", note: "administração multiempresa/RBAC, compras/depósitos, CRM comercial/propostas, financeiro avançado, design system, auditoria e builds multiplataforma" },
  { tag: "v0.6.0", date: "2026-12-18", note: "exportação .md em lote corrigida, auditoria integral (integridade/segurança), benchmarking MIT, IPA iOS não assinado e calculadoras alinhadas à planilha" },
  { tag: "v0.4.0", date: "2026-12-17", note: "templates editáveis, exportação universal (ODS/XLSX/CSV/PDF/MD/JSON) e AppImage corrigido" },
  { tag: "v0.3.0", date: "2026-12-17", note: "interface responsiva, 17 seções, revisão de segurança, macOS Intel/Universal2 e wheel completo" },
  { tag: "v0.2.0", date: "2026-12-16", note: "planilha de 29 abas, identidade visual oficial, macOS Apple Silicon e instalador Windows" },
  { tag: "v0.1.0", date: "2026-12-15", note: "primeira release pública (MIT, offline-first)" },
];
