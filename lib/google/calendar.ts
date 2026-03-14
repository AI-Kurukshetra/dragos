import { google } from 'googleapis';
import fs from 'node:fs';

export type DemoBooking = {
  name: string;
  email: string;
  company?: string;
  datetime: string;
  notes?: string;
};

function loadServiceAccount() {
  const jsonPath = process.env.GOOGLE_SERVICE_ACCOUNT_JSON_PATH;
  if (!jsonPath) {
    throw new Error('GOOGLE_SERVICE_ACCOUNT_JSON_PATH is not configured');
  }
  const raw = fs.readFileSync(jsonPath, 'utf8');
  return JSON.parse(raw);
}

export async function createDemoEvent(booking: DemoBooking) {
  const serviceAccount = loadServiceAccount();
  const calendarId = process.env.GOOGLE_CALENDAR_ID;
  if (!calendarId) {
    throw new Error('GOOGLE_CALENDAR_ID is not configured');
  }

  const auth = new google.auth.JWT({
    email: serviceAccount.client_email,
    key: serviceAccount.private_key,
    scopes: ['https://www.googleapis.com/auth/calendar']
  });

  const calendar = google.calendar({ version: 'v3', auth });
  const durationMinutes = Number(process.env.DEMO_DURATION_MINUTES || '30');
  const start = new Date(booking.datetime);
  const end = new Date(start.getTime() + durationMinutes * 60 * 1000);

  const response = await calendar.events.insert({
    calendarId,
    conferenceDataVersion: 1,
    requestBody: {
      summary: `Dinos Demo — ${booking.name}`,
      description: [
        `Name: ${booking.name}`,
        `Email: ${booking.email}`,
        booking.company ? `Company: ${booking.company}` : null,
        booking.notes ? `Notes: ${booking.notes}` : null
      ]
        .filter(Boolean)
        .join('\n'),
      start: { dateTime: start.toISOString() },
      end: { dateTime: end.toISOString() },
      attendees: [
        { email: booking.email },
        { email: process.env.INTERNAL_TEAM_EMAIL || calendarId }
      ],
      conferenceData: {
        createRequest: {
          requestId: `dinos-${Date.now()}`,
          conferenceSolutionKey: { type: 'hangoutsMeet' }
        }
      }
    }
  });

  return response.data;
}
