# Persona AI

An intelligent, minimal chat application where you can interact with lifelike digital avatars of popular tech educators. Ask direct questions to **Hitesh Chaudhary sir**  or deep dive into React concepts with **Piyush Garg sir**.



## Features

- **Authentic Personas:** System prompts designed to accurately reflect the tone, teaching style, and personality of real-world educators.
- **Fast Streaming:** Built on the Vercel AI SDK v7, generating real-time responses with low latency.
- **Minimal Design:** A clean, distraction-free UI built with Tailwind CSS.
- **Secure:** System prompts are securely injected on the server side.
- **Powered by OpenRouter:** Flexibility to use the smartest LLMs available via OpenRouter.

---

## The Mentors

### Hitesh Chaudhary
**"Your tech mentor"**
Direct, practical, and highly experienced. Explains complex architecture and web development concepts in his signature style.

### Piyush Garg
**"Let's code together"**
Deeply technical and philosophical. Breaks down the internals of React, Next.js, and system design with step-by-step analogies.

---

## Getting Started

### 1. Clone & Install
```bash
git clone https://github.com/your-username/persona-ai.git
cd persona-ai
bun install
```

### 2. Configure Environment
Copy the example environment file:
```bash
cp .env.example .env.local
```
Add your **OpenRouter API Key** to `.env.local`:
```env
OPENROUTER_API_KEY=your_api_key_here
OPENROUTER_MODEL=openai/gpt-4o-mini
```

### 3. Run the Development Server
```bash
bun run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS + Lucide Icons
- **AI Integration:** Vercel AI SDK (v7) + OpenRouter Provider
- **Language:** TypeScript
- **Package Manager:** Bun
