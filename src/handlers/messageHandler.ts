import { getSession, saveSession, clearSession } from '../services/session';
import { getAIResponse } from '../services/ai';
import { sendWhatsAppMessage } from '../services/whatsapp';
import { saveLead } from '../services/leads';
import { sendNotifications } from '../services/notify';
import { SessionData } from '../types/session';

export async function handleIncomingMessage(phone: string, text: string) {
  let session: SessionData = await getSession(phone) || {
    phone,
    step: 'greeting',
    history: [],
    lead: { phone },
    startedAt: new Date().toISOString(),
    lastActiveAt: new Date().toISOString(),
  };

  session.history.push({ role: 'user', content: text });
  session.lastActiveAt = new Date().toISOString();

  const aiResponse = await getAIResponse(session.history);

  const leadCompleteMatch = aiResponse.match(/LEAD_COMPLETE:(\{.*\})/);

  if (leadCompleteMatch) {
    try {
      const leadData = JSON.parse(leadCompleteMatch[1]);
      const fullLead = { ...session.lead, ...leadData, phone };

      await saveLead(fullLead, session.history);
      await sendNotifications(fullLead);

      const cleanResponse = aiResponse.replace(/LEAD_COMPLETE:\{.*\}/, '').trim();
      await sendWhatsAppMessage(phone, cleanResponse);

      await clearSession(phone);
      return;
    } catch (err) {
      console.error('Lead parsing error:', err);
    }
  }

  session.history.push({ role: 'assistant', content: aiResponse });
  await saveSession(phone, session);
  await sendWhatsAppMessage(phone, aiResponse);
}
