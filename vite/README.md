# Vite: um exemplo prático

## Pré-requisitos & Instalação

### Windows

Abra o PowerShell ou Terminal como Administrador (para a instalação do Node.js) e execute:

    # 1. Instalar o Node.js (caso não possua)
    winget install -e --id OpenJS.NodeJS

    # 2. Entrar na pasta do projeto, instalar dependências e rodar
    npm install vite
    npm run dev

### Linux (Arch Linux)

Abra o terminal e execute:

    # 1. Instalar o Node.js e NPM
    sudo pacman -S npm

    # 2. Entrar na pasta do projeto, instalar dependências e rodar
    npm install vite
    npm run dev

## Comandos Disponíveis

| Comando         | Descrição                                                                         |
| --------------- | --------------------------------------------------------------------------------- |
| npm run dev     | Inicia o servidor local de desenvolvimento instantâneo (porta padrão 5173)        |
| npm run build   | Executa o build de produção via Rollup, gerando a pasta dist/ com chunks isolados |
| npm run preview | Executa localmente o resultado da pasta dist/ para validação pré-deploy           |

──────
