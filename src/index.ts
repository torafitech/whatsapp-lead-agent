import 'dotenv/config';
import express from 'express';
import { webhookRouter } from './routes/webhook';

const app = express();
app.use(express.json());
app.use('/webhook', webhookRouter);

app.get('/health', (_, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
