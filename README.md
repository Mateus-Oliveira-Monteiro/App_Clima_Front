# 🌦️ Clima App — Front-end (React)

Interface em **React 19 + Vite** para consultar a **previsão do tempo de 7 dias** de qualquer cidade brasileira, com dados do **CPTEC/INPE**. O usuário busca a cidade, escolhe na lista e vê a previsão do dia em destaque e os próximos dias em cards, com ícones e descrições em português.

![React](https://img.shields.io/badge/React%2019-20232A?logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Oxlint](https://img.shields.io/badge/lint-Oxlint-555)

> 🔗 **Back-end:** [App_Clima_Back](https://github.com/Mateus-Oliveira-Monteiro/App_Clima_Back) (Java, BFF que converte o XML do INPE em JSON)

## Como funciona

```mermaid
stateDiagram-v2
    [*] --> Busca: usuário digita a cidade
    Busca --> Carregando: clicar em Buscar
    Carregando --> ListaCidades: GET /api/cidades
    Carregando --> Erro: falha de rede ou nenhuma cidade
    ListaCidades --> Carregando2: seleciona cidade
    Carregando2 --> Previsao: GET /api/previsao
    Previsao --> Busca: nova busca
    Erro --> Busca
```

1. **Estado com hooks.** `useState` guarda a busca, as cidades, a cidade escolhida, a previsão, o carregamento e o erro.
2. **Requisições.** São dois `fetch()` para o back-end em `http://localhost:8080/api`: um para `/cidades?query=` e outro para `/previsao?cidadeId=`.
3. **Tradução das siglas do INPE.** O dicionário `weatherMap` converte as 23 siglas da API (`cl`, `pn`, `c`, `t`…) em emoji e descrição. Por exemplo, `pn` vira ⛅ "Parcialmente Nublado" e `t` vira 🌩️ "Tempestade".
4. **Correção de fuso horário.** Uma data `"AAAA-MM-DD"` é interpretada como meia-noite UTC, o que no Brasil (UTC−3) mostra o dia anterior. Para evitar isso, a data é criada ao meio-dia antes de formatar.

```mermaid
flowchart LR
    A[App.jsx] -- fetch --> B[(App_Clima_Back :8080)]
    B -- XML→JSON --> A
    A --> H[Card do dia<br/>ícone · mín · máx · IUV]
    A --> D[Cards dos próximos 6 dias]
```

## Estrutura

```
src/
├── App.jsx      # estados, chamadas à API, weatherMap e renderização
├── App.css      # estilos dos cards e da busca
├── main.jsx     # ponto de entrada
└── assets/
```

## Como executar

1. Suba o back-end ([instruções](https://github.com/Mateus-Oliveira-Monteiro/App_Clima_Back#como-executar-localmente)). Ele precisa estar rodando em `http://localhost:8080`.
2. Depois:

```bash
npm install
npm run dev      # http://localhost:5173
npm run lint     # oxlint
```

## O que aprendi

- Consumo de uma API própria a partir do React, com estados de carregamento e erro.
- Integração front ↔ back com CORS em portas diferentes.
- Mapeamento de códigos de domínio (siglas meteorológicas) para uma interface amigável.
- Armadilhas de fuso horário com `Date` em JavaScript.
