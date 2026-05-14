import { Resend } from 'resend';
import { LeadData } from '../types/lead';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendNotifications(lead: LeadData): Promise<void> {
  await Promise.allSettled([
    sendEmail(lead),
    sendSlack(lead),
  ]);
}

async function sendEmail(lead: LeadData): Promise<void> {
  await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL!,
    to: process.env.RESEND_TO_EMAIL!,
    subject: `New Lead: ${lead.name} — ${lead.serviceInterest}`,
    html: `
      <h2>New WhatsApp Lead</h2>
      <table>
        <tr><td><b>Name</b></td><td>${lead.name}</td></tr>
        <tr><td><b>Phone</b></td><td>${lead.phone}</td></tr>
        <tr><td><b>Email</b></td><td>${lead.email}</td></tr>
        <tr><td><b>Company</b></td><td>${lead.company} (${lead.companySize})</td></tr>
        <tr><td><b>Service</b></td><td>${lead.serviceInterest}</td></tr>
        <tr><td><b>Budget</b></td><td>${lead.budgetRange}</td></tr>
        <tr><td><b>Timeline</b></td><td>${lead.timeline}</td></tr>
        <tr><td><b>Pain point</b></td><td>${lead.painPoint}</td></tr>
        <tr><td><b>Best time to call</b></td><td>${lead.bestTimeToCall}</td></tr>
      </table>
    `,
  });
}

async function sendSlack(lead: LeadData): Promise<void> {
  await fetch(process.env.SLACK_WEBHOOK_URL!, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      text: `*New WhatsApp Lead* — ${lead.name}`,
      blocks: [
        {
          type: 'section',
          text: {
            type: 'mrkdwn',
            text: `*New lead captured via WhatsApp*\n*Name:* ${lead.name}\n*Company:* ${lead.company}\n*Service:* ${lead.serviceInterest}\n*Budget:* ${lead.budgetRange}\n*Email:* ${lead.email}\n*Phone:* ${lead.phone}`,
          },
        },
      ],
    }),
  });
}
