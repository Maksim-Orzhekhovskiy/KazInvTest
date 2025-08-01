# Vue Chat Application

Чат-приложение с ИИ-ассистентом и голосовым вводом на Nuxt 3 + Express.js.

## Технологии

**Frontend:**
- Nuxt 3 + TypeScript
- Tailwind CSS
- Web Speech API
- Atomic Design

**Backend:**
- Express.js + TypeScript
- OpenAI API (GPT-3.5-turbo)
- Winston логирование
- Rate limiting

## Структура
```
KazInvest/
├── frontend/    # Nuxt 3 + TypeScript
└── backend/     # Express.js API
```

## Настройка

**Backend `.env`:**
```bash
OPENAI_API_KEY=your_key_here
OPENAI_MODEL=gpt-3.5-turbo
PORT=8080
FRONTEND_ORIGIN=http://localhost:3000
LOG_LEVEL=info
NODE_ENV=development
```

## Запуск

**Backend:**
```bash
cd backend && npm install && npm start
```

**Frontend:**
```bash
cd frontend && yarn install && yarn dev
```

## Особенности
- ✅ Голосовой ввод
- ✅ OpenAI интеграция
- ✅ TypeScript
- ✅ Компонентная архитектура
- ✅ Winston логирование
