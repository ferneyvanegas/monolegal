import { getTransporter, EMAIL_FROM } from '../config/email';
import { primerRecordatorioTemplate, segundoRecordatorioTemplate } from './email-templates';

export async function sendStatusNotification(
  clientEmail: string,
  clientName: string,
  invoiceId: string,
  currentStatus: string
): Promise<void> {
  if (!clientEmail) {
    throw new Error('Client email is required');
  }

  const templates: Record<string, { subject: string; html: string }> = {
    primerrecordatorio: primerRecordatorioTemplate(clientName, invoiceId),
    segundorecordatorio: segundoRecordatorioTemplate(clientName, invoiceId),
  };

  const content = templates[currentStatus];
  if (!content) {
    throw new Error(`Unknown status: ${currentStatus}`);
  }

  await getTransporter().sendMail({
    from: EMAIL_FROM,
    to: clientEmail,
    subject: content.subject,
    html: content.html,
  });
}
