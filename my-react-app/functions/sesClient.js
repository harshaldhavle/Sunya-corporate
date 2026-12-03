import { SESClient, SendEmailCommand } from '@aws-sdk/client-ses';

const DEFAULT_FROM_EMAIL = 'noreply@sifworld.com';

export function getSesStatus() {
  const region = process.env.AWS_REGION;
  const accessKeyId = process.env.AWS_ACCESS_KEY_ID;
  const secretAccessKey = process.env.AWS_SECRET_ACCESS_KEY;
  const fromEmail = process.env.SES_FROM_EMAIL || DEFAULT_FROM_EMAIL;

  return {
    configured: Boolean(region && accessKeyId && secretAccessKey && fromEmail),
    region: region || null,
    fromEmail,
  };
}

let cachedClient = null;

function getSesClient() {
  const status = getSesStatus();
  if (!status.configured) {
    throw new Error(
      'AWS SES is not configured in functions/.env (AWS_REGION, AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY).'
    );
  }

  if (!cachedClient) {
    cachedClient = new SESClient({
      region: process.env.AWS_REGION,
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
      },
    });
  }
  return cachedClient;
}

export async function sendSesEmail({ to, subject, text, html, replyTo }) {
  const client = getSesClient();
  const source = process.env.SES_FROM_EMAIL || DEFAULT_FROM_EMAIL;

  const command = new SendEmailCommand({
    Source: source,
    Destination: {
      ToAddresses: Array.isArray(to) ? to : [to],
    },
    ReplyToAddresses: replyTo ? [replyTo] : undefined,
    Message: {
      Subject: { Data: subject, Charset: 'UTF-8' },
      Body: {
        Text: { Data: text, Charset: 'UTF-8' },
        Html: { Data: html, Charset: 'UTF-8' },
      },
    },
  });

  return client.send(command);
}
