import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const {
  SMTP_HOST,
  SMTP_PORT,
  SMTP_USER,
  SMTP_PASS,
  EMAIL_FROM,
} = process.env;

function validateConfig(): void {
  const missing: string[] = [];
  if (!SMTP_HOST) missing.push('SMTP_HOST');
  if (!SMTP_PORT) missing.push('SMTP_PORT');
  if (!SMTP_USER) missing.push('SMTP_USER');
  if (!SMTP_PASS) missing.push('SMTP_PASS');
  if (!EMAIL_FROM) missing.push('EMAIL_FROM');
  if (missing.length > 0) {
    throw new Error(`Missing email configuration: ${missing.join(', ')}`);
  }
}

export function createTransporter(): nodemailer.Transporter {
  validateConfig();
  return nodemailer.createTransport({
    host: SMTP_HOST!,
    port: Number(SMTP_PORT!),
    secure: Number(SMTP_PORT!) === 465,
    auth: {
      user: SMTP_USER!,
      pass: SMTP_PASS!,
    },
  });
}

export const transporter = createTransporter();
export { EMAIL_FROM };
