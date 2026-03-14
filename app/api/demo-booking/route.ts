import { NextResponse } from 'next/server';
import { sendDemoConfirmation } from '@/lib/email/mailer';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, company, datetime, notes } = body ?? {};

    if (!name || !email || !datetime) {
      return NextResponse.json(
        { success: false, error: 'Name, email, and date/time are required.' },
        { status: 400 }
      );
    }

    const meetingBase = process.env.MEETING_BASE_URL || 'https://meet.jit.si';
    const safeName = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const meetLink = `${meetingBase}/dinos-demo-${safeName}-${Date.now()}`;

    const formattedTime = new Date(datetime).toLocaleString();
    const text = [
      'Dinos Demo Confirmed',
      `Hi ${name},`,
      `Your demo is scheduled for ${formattedTime}.`,
      `Meet link: ${meetLink}`,
      `We have also invited ${process.env.INTERNAL_TEAM_EMAIL}.`,
      'Thanks,',
      'Dinos Team'
    ].join('\n');
    const html = `
      <div style="font-family: Arial, sans-serif;">
        <h2>Dinos Demo Confirmed</h2>
        <p>Hi ${name},</p>
        <p>Your demo is scheduled for <strong>${formattedTime}</strong>.</p>
        <p>Meet link: <a href="${meetLink}">${meetLink}</a></p>
        <p>We have also invited ${process.env.INTERNAL_TEAM_EMAIL}.</p>
        <p>Thanks,<br/>Dinos Team</p>
      </div>
    `;

    let emailWarning: string | undefined;
    let emailId: string | undefined;
    try {
      const data = await sendDemoConfirmation({
        to: email,
        subject: 'Your Dinos demo is confirmed',
        html,
        text
      });
      emailId = data?.id;
      if (!emailId) {
        emailWarning = 'Email accepted but no message id returned.';
      }
    } catch (mailError) {
      const message = mailError instanceof Error ? mailError.message : 'Email failed';
      emailWarning = message;
    }

    return NextResponse.json({ success: true, meetLink, warning: emailWarning, emailId });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to schedule demo';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
