import { toast } from "sonner";

const escapeHtml = (str) =>
  String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const formatLabel = (key) =>
  key
    .replace(/([A-Z])/g, " $1")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export const sendEmail = async (
  formRef,
  subject = "New Submission from Website",
  successMessage = "Message sent successfully!"
) => {
  try {
    const formData = new FormData(formRef.current);
    const data = Object.fromEntries(formData.entries());

    const rowsHtml = Object.entries(data)
      .filter(([, value]) => String(value ?? "").trim() !== "")
      .map(([key, value]) => {
        const label = escapeHtml(formatLabel(key));
        const formattedValue = escapeHtml(value).replace(/\n/g, "<br />");
        return `
          <tr>
            <td style="padding: 12px 0; border-bottom: 1px solid #f1f5f9; width: 34%; vertical-align: top; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em; color: #64748b;">
              ${label}
            </td>
            <td style="padding: 12px 0 12px 16px; border-bottom: 1px solid #f1f5f9; vertical-align: top; font-size: 14px; line-height: 1.5; color: #0f172a;">
              ${formattedValue}
            </td>
          </tr>
        `;
      })
      .join("");

    const submittedAt = new Date().toLocaleString("en-US", {
      dateStyle: "medium",
      timeStyle: "short",
    });

    // Minimal, organized HTML email template with inline styles for client compatibility
    const htmlContent = `
      <div style="margin: 0; padding: 32px 16px; background-color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #0f172a;">
        <table role="presentation" cellpadding="0" cellspacing="0" style="width: 100%; max-width: 580px; margin: 0 auto; background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;">
          <tr>
            <td style="padding: 24px 28px 20px; border-bottom: 1px solid #e2e8f0;">
              <p style="margin: 0 0 6px; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; color: #0d9488;">
                Veylora Cargo Services
              </p>
              <h2 style="margin: 0; font-size: 18px; font-weight: 600; line-height: 1.3; color: #0f172a;">
                ${escapeHtml(subject)}
              </h2>
            </td>
          </tr>
          <tr>
            <td style="padding: 8px 28px 20px;">
              <table role="presentation" cellpadding="0" cellspacing="0" style="width: 100%; border-collapse: collapse;">
                ${rowsHtml}
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding: 16px 28px; background-color: #f8fafc; border-top: 1px solid #e2e8f0; font-size: 12px; color: #64748b;">
              Submitted via website form &bull; ${escapeHtml(submittedAt)}
            </td>
          </tr>
        </table>
      </div>
    `;

    const response = await fetch("/api/send-email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        subject: subject,
        html: htmlContent,
        replyTo: data.email ? String(data.email).trim() : undefined,
        // to: "info@veyloracargoservices.com", // Handled by API default, or can be passed here
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Failed to send email");
    }

    toast.success(successMessage);
    formRef.current.reset();
    return true;
  } catch (error) {
    console.error("FAILED...", error);
    toast.error("Failed to send message. Please try again.");
    return false;
  }
};
