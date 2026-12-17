// SPDX-License-Identifier: MIT
// Dados da release atual e histórico. Ao publicar uma release nova, atualize
// apenas este arquivo (a página de download é gerada a partir dele).
export const REPO = "https://github.com/Korvetlia-Labs/korvetlia-community";

export const current = {
  tag: "v0.4.0",
  version: "0.4.0",
  downloads: [
    {
      group: "Linux · x86_64",
      links: [
        ["Executável", "korvetlia-community-linux-x86_64"],
        ["AppImage", "korvetlia-community-0.4.0-linux-x86_64.AppImage"],
        ["DEB", "korvetlia-community-0.4.0-linux-x86_64.deb"],
        ["RPM", "korvetlia-community-0.4.0-linux-x86_64.rpm"],
        ["TAR.GZ", "korvetlia-community-0.4.0-linux-x86_64.tar.gz"],
      ],
    },
    {
      group: "Linux · ARM64",
      links: [
        ["Executável", "korvetlia-community-linux-arm64"],
        ["AppImage", "korvetlia-community-0.4.0-linux-arm64.AppImage"],
        ["DEB", "korvetlia-community-0.4.0-linux-arm64.deb"],
        ["RPM", "korvetlia-community-0.4.0-linux-arm64.rpm"],
        ["TAR.GZ", "korvetlia-community-0.4.0-linux-arm64.tar.gz"],
      ],
    },
    {
      group: "Windows · x64",
      links: [
        ["Instalador EXE", "korvetlia-community-0.4.0-windows-x64-setup.exe"],
        ["ZIP portátil", "korvetlia-community-0.4.0-windows-x64.zip"],
      ],
    },
    {
      group: "macOS · Apple Silicon (ARM64)",
      links: [
        ["DMG", "korvetlia-community-0.4.0-macos-arm64.dmg"],
        ["PKG", "korvetlia-community-0.4.0-macos-arm64.pkg"],
        ["ZIP", "korvetlia-community-0.4.0-macos-arm64.zip"],
      ],
    },
    {
      group: "macOS · Intel (x86_64)",
      links: [
        ["DMG", "korvetlia-community-0.4.0-macos-x86_64.dmg"],
        ["PKG", "korvetlia-community-0.4.0-macos-x86_64.pkg"],
        ["ZIP", "korvetlia-community-0.4.0-macos-x86_64.zip"],
      ],
    },
    {
      group: "macOS · Universal2",
      links: [
        ["DMG", "korvetlia-community-0.4.0-macos-universal2.dmg"],
        ["PKG", "korvetlia-community-0.4.0-macos-universal2.pkg"],
        ["ZIP", "korvetlia-community-0.4.0-macos-universal2.zip"],
      ],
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
        ["Wheel", "korvetlia_community-0.4.0-py3-none-any.whl"],
        ["sdist", "korvetlia_community-0.4.0.tar.gz"],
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
    ["Linux x86_64", "Sim — v0.4.0", "Executável, AppImage, DEB, RPM e TAR.GZ (smoke com janela real no CI)"],
    ["Linux ARM64", "Sim — v0.4.0", "Executável, AppImage, DEB, RPM e TAR.GZ (smoke com janela real no CI)"],
    ["Windows x64", "Sim — v0.4.0", "Instalador EXE e ZIP portátil (não assinados; SmartScreen pode avisar)"],
    ["Windows ARM64", "Não", "Kivy upstream não publica dependências nativas ARM64 para Windows"],
    ["macOS ARM64", "Sim — v0.4.0", "DMG, PKG e ZIP (.app assinado ad-hoc)"],
    ["macOS Intel", "Sim — v0.4.0", "DMG, PKG e ZIP (.app assinado ad-hoc)"],
    ["macOS Universal2", "Sim — v0.4.0", "DMG, PKG e ZIP com todas as fatias Mach-O universais verificadas"],
    ["Android", "Parcial", "APK de debug validado em emulador; APK/AAB de produção assinados exigem keystore do proprietário"],
    ["iOS", "Não", "Requer certificados/perfil Apple do proprietário"],
    ["Planilha (qualquer sistema com LibreOffice)", "Sim", "ODS principal + XLSX, sem macros"],
  ],
};

export const history = [
  { tag: "v0.4.0", date: "2026-12-17", note: "templates editáveis, exportação universal (ODS/XLSX/CSV/PDF/MD/JSON) e AppImage corrigido" },
  { tag: "v0.3.0", date: "2026-12-17", note: "interface responsiva, 17 seções, revisão de segurança, macOS Intel/Universal2 e wheel completo" },
  { tag: "v0.2.0", date: "2026-12-16", note: "planilha de 29 abas, identidade visual oficial, macOS Apple Silicon e instalador Windows" },
  { tag: "v0.1.0", date: "2026-12-15", note: "primeira release pública (MIT, offline-first)" },
];
