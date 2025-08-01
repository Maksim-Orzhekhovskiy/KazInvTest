# Chat Backend API

Express.js API сервер для чат-приложения с интеграцией OpenAI

## Технологии
- **Express.js** + TypeScript
- **OpenAI API** (GPT-3.5-turbo)
- **Winston** логирование
- **Rate Limiting**

## API

### POST /api/chat
```json
// Request
{"prompt": "Ваш вопрос"}

// Response
{"ok": true, "text": "Ответ от GPT"}
```

### GET /health
```json
{"ok": true, "status": "healthy"}
```

## Настройка

Создайте `.env`:
```bash
OPENAI_API_KEY=your_key_here
PORT=8080
FRONTEND_ORIGIN=http://localhost:3000
```

## Запуск
```bash
npm install
npm run build
npm start
```

## Особенности
- ✅ OpenAI интеграция
- ✅ Rate limiting (10 req/min)
- ✅ Winston логирование
- ✅ TypeScript
- ✅ Обработка ошибок
