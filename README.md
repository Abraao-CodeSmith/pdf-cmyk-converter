# 🎨 PDF CMYK Converter

Converte PDFs do Canva (RGB) para PDF compatível com CorelDraw (CMYK) usando Ghostscript.

## 📋 Sobre o Projeto

PDFs exportados do Canva frequentemente apresentam erro de "arquivo danificado" ao abrir no CorelDraw. Isso acontece porque o Canva exporta em RGB (cores de tela) enquanto o CorelDraw espera CMYK (cores de impressão).

Este script resolve o problema **recriando** o PDF em CMYK, mantendo a qualidade e compatibilidade com softwares gráficos.

## ✨ Funcionalidades

- 🔄 Converte PDF RGB para CMYK
- 🖨️ Mantém qualidade para impressão
- 💾 Preserva texto como preto puro (evita texto "quebrado" em separações)
- 📁 Adiciona prefixo `compativelCdr_` ao arquivo convertido
- 🚀 Interface simples por linha de comando

## 📦 Pré-requisitos

### Node.js
- Versão 12 ou superior
- Download: [nodejs.org](https://nodejs.org/)

### Ghostscript
- **Obrigatório para a conversão**
- Download: [https://www.ghostscript.com/releases/gsdnld.html](https://www.ghostscript.com/releases/gsdnld.html)
- **Importante**: Durante a instalação, marque a opção "Add Ghostscript to system PATH"

## 🚀 Instalação

### 1. Clone o repositório
```bash
git clone https://github.com/Abraao-CodeSmith/pdf-cmyk-converter.git
cd pdf-cmyk-converter