import { Router, Request, Response } from 'express';
import { handleIncomingMessage } from '../handlers/messageHandler';
import crypto from 'crypto';

export const webhookRouter = Router();

webhookRouter.get('/', (req: Request, res: Response) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode === 'subscribe' && token === process.env.META_VERIFY_TOKEN) {
    console.log('Webhook verified');
    return res.status(200).send(challenge);
  }
  return res.sendStatus(403);
});

webhookRouter.post('/', async (req: Request, res: Response) => {
  const signature = req.headers['x-hub-signature-256'] as string;
  const body = JSON.stringify(req.body);
  const expectedSig = 'sha256=' + crypto
    .createHmac('sha256', process.env.META_APP_SECRET!)
    .update(body)
    .digest('hex');

  if (signature !== expectedSig) {
    console.error('Invalid signature');
    return res.sendStatus(403);
  }

  // Ack immediately — WhatsApp requires response within 5 seconds
  res.sendStatus(200);

  try {
    const entry = req.body?.entry?.[0];
    const change = entry?.changes?.[0];
    const message = change?.value?.messages?.[0];

    if (!message || message.type !== 'text') return;

    const from = message.from;
    const text = message.text.body;

    await handleIncomingMessage(from, text);
  } catch (err) {
    console.error('Webhook processing error:', err);
  }
});
