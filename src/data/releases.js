// SPDX-License-Identifier: MIT
// Dados da release atual e histórico. Ao publicar uma release nova, atualize
// apenas este arquivo (a página de download é gerada a partir dele).
export const REPO = "https://github.com/Korvetlia-Labs/korvetlia-community";

export const current = {
  tag: "v0.2.0",
  version: "0.2.0",
  downloads: [
    { group: "Linux · x86_64", links: [["AppImage", "korvetlia-community-0.2.0-linux-x86_64.AppImage"], ["DEB", "korvetlia-community-0.2.0-linux-x86_64.deb"], ["RPM", "korvetlia-community-0.2.0-linux-x86_64.rpm"]] },
    { group: "Linux · ARM64", links: [["AppImage", "korvetlia-community-0.2.0-linux-arm64.AppImage"], ["DEB", "korvetlia-community-0.2.0-linux-arm64.deb"], ["RPM", "korvetlia-community-0.2.0-linux-arm64.rpm"]] },
    { group: "Windows · x64", links: [["Instalador EXE", "korvetlia-community-0.2.0-windows-x64-setup.exe"], ["ZIP portátil", "korvetlia-community-0.2.0-windows-x64.zip"]] },
    { group: "macOS · Apple Silicon (ARM64)", links: [["DMG", "korvetlia-community-0.2.0-macos-arm64.dmg"], ["PKG", "korvetlia-community-0.2.0-macos-arm64.pkg"], ["ZIP", "korvetlia-community-0.2.0-macos-arm64.zip"]] },
    { group: "Qualquer sistema com LibreOffice/Excel", links: [["Planilha ODS", "korvetlia-community.ods"], ["XLSX", "korvetlia-community.xlsx"]] },
    { group: "Checksums", links: [["SHA256SUMS.txt", "SHA256SUMS.txt"]] },
  ],
  platforms: [
    ["Linux x86_64", "Sim — v0.2.0", "Executável, AppImage, DEB, RPM e TAR.GZ na release oficial"],
    ["Linux ARM64", "Sim — v0.2.0", "AppImage, DEB, RPM e TAR.GZ na release oficial"],
    ["Windows x64", "Sim — v0.2.0", "Instalador EXE e ZIP portátil na release oficial (não assinados)"],
    ["Windows ARM64", "Não", "Kivy upstream não publica dependências nativas ARM64 para Windows"],
    ["macOS ARM64", "Sim — v0.2.0", "DMG, PKG e ZIP (.app assinado ad-hoc; remova a quarentena se o Gatekeeper bloquear)"],
    ["macOS Intel/Universal2", "Não", "Runner Intel indisponível no GitHub Actions"],
    ["Android · iOS", "Em validação", "Android bloqueado por dependência upstream; iOS requer certificados Apple"],
    ["Planilha (qualquer sistema com LibreOffice)", "Sim", "ODS principal + XLSX, sem macros — opção A acima"],
  ],
};

export const history = [
  { tag: "v0.2.0", date: "2026-12-16", note: "planilha de 29 abas, identidade visual oficial, macOS Apple Silicon e instalador Windows" },
  { tag: "v0.1.0", date: "2026-12-15", note: "primeira release pública (MIT, offline-first)" },
];
