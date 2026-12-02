# 🌦️ Clima App — Front end (React)

A **React 19 + Vite** interface to check the **7-day weather forecast** for any Brazilian city, with data from **CPTEC/INPE** (Brazil's national weather service). The user searches for a city, picks it from the list and sees today's forecast highlighted and the following days as cards, with icons and descriptions in Portuguese.

![React](https://img.shields.io/badge/React%2019-20232A?logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Oxlint](https://img.shields.io/badge/lint-Oxlint-555)

> 🔗 **Back end:** [App_Clima_Back](https://github.com/Mateus-Oliveira-Monteiro/App_Clima_Back) (Java BFF that converts INPE's XML into JSON)

## How it works

```mermaid
stateDiagram-v2
    [*] --> Search: user types the city
    Search --> Loading: click Search
    Loading --> CityList: GET /api/cidades
    Loading --> Error: network failure or no city found
    CityList --> Loading2: selects a city
    Loading2 --> Forecast: GET /api/previsao
    Forecast --> Search: new search
    Error --> Search
```

1. **State with hooks.** `useState` holds the search text, the cities, the selected city, the forecast, the loading flag and the error.
2. **Requests.** Two `fetch()` calls to the back end at `http://localhost:8080/api`: one to `/cidades?query=` and another to `/previsao?cidadeId=`.
3. **Translating INPE's codes.** The `weatherMap` dictionary converts the API's 23 codes (`cl`, `pn`, `c`, `t`…) into an emoji and a description. For example, `pn` becomes ⛅ "Parcialmente Nublado" (partly cloudy) and `t` becomes 🌩️ "Tempestade" (storm).
4. **Time zone fix.** A `"YYYY-MM-DD"` date is parsed as midnight UTC, which in Brazil (UTC−3) shows the previous day. To avoid that, the date is created at noon before formatting.

```mermaid
flowchart LR
    A[App.jsx] -- fetch --> B[(App_Clima_Back :8080)]
    B -- XML→JSON --> A
    A --> H[Today's card<br/>icon · min · max · UV index]
    A --> D[Cards for the next 6 days]
```

## Structure

```
src/
├── App.jsx      # state, API calls, weatherMap and rendering
├── App.css      # card and search styles
├── main.jsx     # entry point
└── assets/
```

## How to run

1. Start the back end ([instructions](https://github.com/Mateus-Oliveira-Monteiro/App_Clima_Back#running-locally)). It must be running at `http://localhost:8080`.
2. Then:

```bash
npm install
npm run dev      # http://localhost:5173
npm run lint     # oxlint
```

## What I learned

- Consuming my own API from React, with loading and error states.
- Front ↔ back integration with CORS across different ports.
- Mapping domain codes (weather abbreviations) to a friendly interface.
- Time zone pitfalls with `Date` in JavaScript.
