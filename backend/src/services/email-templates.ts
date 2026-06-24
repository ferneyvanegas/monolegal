interface EmailContent {
  subject: string;
  html: string;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function primerRecordatorioTemplate(clientName: string, invoiceId: string): EmailContent {
  const name = escapeHtml(clientName);
  return {
    subject: `Factura #${invoiceId} — Ha pasado a segundo recordatorio`,
    html: `
      <h2>Estimado/a ${name},</h2>
      <p>Le informamos que su factura <strong>#${invoiceId}</strong> ha pasado a <strong>segundo recordatorio</strong>.</p>
      <p>Por favor, realice el pago a la brevedad para evitar la desactivación del servicio.</p>
      <hr>
      <p>Atentamente,<br>Equipo Monolegal</p>
    `.trim(),
  };
}

export function segundoRecordatorioTemplate(clientName: string, invoiceId: string): EmailContent {
  const name = escapeHtml(clientName);
  return {
    subject: `Factura #${invoiceId} — Será desactivada por falta de pago`,
    html: `
      <h2>Estimado/a ${name},</h2>
      <p>Le informamos que su factura <strong>#${invoiceId}</strong> será <strong>desactivada</strong> por falta de pago.</p>
      <p>Si ya realizó el pago, por favor ignore este mensaje.</p>
      <hr>
      <p>Atentamente,<br>Equipo Monolegal</p>
    `.trim(),
  };
}
