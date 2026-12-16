import { ShopifyLeadFormType } from "@/schemas/shopify-lead-form-schema";
import { SendEmail } from "@/utils/send-email";

const escapeHtml = (value: string) =>
  value.replace(
    /[&<>'"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[c] ?? c,
  );

const row = (label: string, value: string) =>
  `<tr><td style="padding:6px 12px 6px 0;color:#5b6270;vertical-align:top;white-space:nowrap">${escapeHtml(label)}</td><td style="padding:6px 0;color:#0e1116"><strong>${escapeHtml(value || "—")}</strong></td></tr>`;

export async function SendShopifyLead(data: ShopifyLeadFormType): Promise<boolean> {
  const tracking = Object.entries(data.tracking)
    .map(([key, value]) => row(key, value))
    .join("");

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:620px;margin:0 auto;padding:24px">
      <h2 style="margin:0 0 4px">New Shopify project lead</h2>
      <p style="margin:0 0 20px;color:#5b6270;font-size:13px">Multi-step form on the Shopify development landing page.</p>
      <h3 style="margin:0 0 8px;font-size:15px">Contact</h3>
      <table style="border-collapse:collapse;font-size:14px;margin-bottom:20px">
        ${row("Name", data.name)}
        ${row("Email", data.email)}
        ${row("Phone", data.phone)}
        ${row("WhatsApp OK", data.whatsapp ? "Yes" : "No")}
      </table>
      <h3 style="margin:0 0 8px;font-size:15px">Project</h3>
      <table style="border-collapse:collapse;font-size:14px;margin-bottom:20px">
        ${row("Needs", data.need)}
        ${row("Sells", data.business)}
        ${row("Current site", data.website)}
        ${row("Products", data.size)}
        ${row("Features", data.features.join(", "))}
        ${row("Budget", data.budget)}
        ${row("Launch", data.timeline)}
        ${row("Package clicked", data.selectedPackage)}
      </table>
      ${tracking ? `<h3 style="margin:0 0 8px;font-size:15px">Ad tracking</h3><table style="border-collapse:collapse;font-size:13px">${tracking}</table>` : ""}
    </div>`;

  return SendEmail({
    to: process.env.EMAIL_USER || "zevitech25@gmail.com",
    subject: `Shopify lead: ${data.name} · ${data.budget || "no budget"} · ${data.need}`,
    html,
  });
}
