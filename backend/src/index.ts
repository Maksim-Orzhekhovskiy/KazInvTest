import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import routes from './routes';
import { requestLogger, errorHandler } from './middleware';
import logger from './utils/logger';

const app = express();
const PORT = Number(process.env.PORT || 8080);

app.use(requestLogger);
app.use(cors({ origin: process.env.FRONTEND_ORIGIN || true }));
app.use(express.json({ limit: '1mb' }));

app.use(routes);

app.use(errorHandler);

app.listen(PORT, () => {
  logger.info(`Backend listening on http://localhost:${PORT}`);
});
