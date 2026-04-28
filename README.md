# BTC Oracle Master Web App

Mobilně orientovaná webová aplikace (funguje i na desktopu) s prodejně laděným marketingem a chatbotem napojeným na OpenAI API.

## Co aplikace obsahuje

- **Sales landing page**: cold, jasný, emoční copy.
- **Chatbot panel**: "BTC Oracle Master" styl odpovědí.
- **Backend API**: endpoint `/api/chat` přes OpenAI Responses API.
- **Mobile-first UI**: optimalizováno primárně pro telefon, responzivní i pro počítač.

## Požadavky

- Node.js 18+
- OpenAI API key

## Instalace

```bash
npm install
```

## Konfigurace

Vytvoř `.env` soubor:

```env
OPENAI_API_KEY=your_openai_key
OPENAI_MODEL=gpt-4.1-mini
PORT=3000
```

## Spuštění

```bash
npm run dev
```

Aplikace poběží na `http://localhost:3000`.

## Kontrola syntaxe

```bash
npm run check
```
