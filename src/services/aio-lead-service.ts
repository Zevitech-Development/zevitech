import { AioAuditFormType } from "@/schemas/aio-audit-form-schema";
import { SendEmail } from "@/utils/send-email";

const escapeHtml = (value: string) =>
  value.replace(/[&<>'"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[c] ?? c);

export async function SendAioAuditRequest(data: AioAuditFormType): Promise<boolean> {
  const website = escapeHtml(data.website);
  const email = escapeHtml(data.email);

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px">
      <h2 style="margin:0 0 16px">New AIO visibility audit request</h2>
      <p style="margin:4px 0"><strong>Website:</strong> ${website}</p>
      <p style="margin:4px 0"><strong>Email:</strong> ${email}</p>
      <p style="margin:16px 0 0;color:#666;font-size:13px">Sent from the AIO landing page.</p>
    </div>`;

  return SendEmail({
    to: "zevitech25@gmail.com",
    subject: `AIO audit request — ${data.website}`,
    html,
  });
}
