import { Resend } from 'resend';

export async function sendDemoConfirmation(options: {
  to: string;
  subject: string;
  html: string;
  text?: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM || 'Dinos <onboarding@resend.dev>';
  const internal = process.env.INTERNAL_TEAM_EMAIL;

  if (!apiKey) {
    throw new Error('RESEND_API_KEY is missing');
  }

  const resend = new Resend(apiKey);
  const recipients = internal && internal !== options.to ? [options.to, internal] : [options.to];
  const response = await resend.emails.send({
    from,
    to: recipients,
    subject: options.subject,
    html: options.html,
    text: options.text,
    replyTo: internal || undefined
  });
  if (response.error) {
    throw new Error(response.error.message || 'Resend email failed');
  }
  return response.data;
}
