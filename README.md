# AI Chat

Chat interactivo con IA usando **React + TypeScript + Vite**. Conecta con modelos open-source a través de [Groq](https://console.groq.com) (gratis) o cualquier API compatible con OpenAI.

## Características

- Burbujas de chat tipo iMessage con diseño dark mode
- Indicador de escritura animado mientras la IA responde
- Manejo de errores (API key faltante, errores de red)
- Compatible con múltiples proveedores (Groq, OpenAI, OpenRouter, Together...)
- Responsive y moderno

## Tecnologías

- React 19 + TypeScript
- Vite 8
- Groq API (modelo Llama 3.3 70B por defecto)

## Cómo usar

```bash
# 1. Clonar
git clone https://github.com/BelarminoMarcos/ai-chat-app.git
cd ai-chat-app

# 2. Instalar dependencias
npm install

# 3. Configurar API key
cp .env.example .env
# Edita .env y pon tu API key de Groq (gratis en https://console.groq.com)

# 4. Iniciar
npm run dev
```

### Cambiar de proveedor

Edita `.env`:

```env
VITE_API_KEY=sk-tu-key
VITE_API_URL=https://api.openai.com/v1/chat/completions
VITE_MODEL=gpt-3.5-turbo
```

## Scripts

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia servidor de desarrollo |
| `npm run build` | Compila para producción |
| `npm run preview` | Previsualiza build de producción |

## Licencia

MIT
