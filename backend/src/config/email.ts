import nodemailer from 'nodemailer';

function getEnv(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing email configuration: ${key}`);
  }
  return value;
}

export function getTransporter(): nodemailer.Transporter {
  if (process.env.SMTP_HOST === 'localhost' && process.env.NODE_ENV === 'test') {
    return nodemailer.createTransport({ jsonTransport: true });
  }
  return nodemailer.createTransport({
    host: getEnv('SMTP_HOST'),
    port: Number(getEnv('SMTP_PORT')),
    secure: Number(getEnv('SMTP_PORT')) === 465,
    auth: {
      user: getEnv('SMTP_USER'),
      pass: getEnv('SMTP_PASS'),
    },
  });
}

export const EMAIL_FROM = process.env.EMAIL_FROM;
