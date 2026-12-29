import twilio from "twilio";
import { Resend } from "resend";

const twilioClient = process.env.TWILIO_ACCOUNT_SID
  ? twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN)
  : null;

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

export async function sendSMS(to: string, body: string) {
  if (!twilioClient) {
    console.log("[DEMO] Would send SMS to", to, ":", body);
    return { success: true, demo: true };
  }
  try {
    const message = await twilioClient.messages.create({
      body,
      from: process.env.TWILIO_PHONE_NUMBER!,
      to,
    });
    return { success: true, sid: message.sid };
  } catch (error) {
    console.error("SMS error:", error);
    return { success: false, error };
  }
}

export async function sendEmail(to: string, subject: string, html: string) {
  if (!resend) {
    console.log("[DEMO] Would send email to", to, subject);
    return { success: true, demo: true };
  }
  try {
    const data = await resend.emails.send({
      from: process.env.FROM_EMAIL || "outreach@launchlocal661.com",
      to,
      subject,
      html,
    });
    return { success: true, data };
  } catch (error) {
    console.error("Email error:", error);
    return { success: false, error };
  }
}

export function generateColdEmail(businessName: string, category?: string, city = "Bakersfield") {
  const pain = !category
    ? "getting more local customers online"
    : `dominating local search for ${category} services`;

  return {
    subject: `Quick idea for ${businessName} in ${city}`,
    html: `
      <p>Hi there,</p>
      <p>I noticed ${businessName} serves the ${city} area. Many ${category || "local businesses"} are missing out on customers who search on Google every day.</p>
      <p>We help businesses like yours with a professional website, Google & Facebook ads, and local SEO — all on autopilot.</p>
      <p>Would you like me to send a free preview of what your new site and ads could look like?</p>
      <p>Reply "YES" or just ignore this if not interested.</p>
      <p>Best,<br/>Jimmy<br/>Launch Local 661</p>
      <p style="font-size:11px;color:#666;">To stop receiving these emails, reply STOP.</p>
    `,
  };
}

export function generateColdSMS(businessName: string) {
  return `Hi from Launch Local! We help ${businessName} get more local customers with websites, ads & SEO. Want a free preview? Reply YES or STOP to opt out.`;
}