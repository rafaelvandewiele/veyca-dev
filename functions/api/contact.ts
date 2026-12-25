// Cloudflare Pages Function: POST /api/contact
// Proxies to the Day Five worker which sends via Resend (already configured).
// Also supports direct Resend if RESEND_API_KEY is set on this Pages project.

interface FormData {
  name: string;
  email: string;
  company?: string;
  projectType?: string;
  business?: string;
  budget?: string;
  message: string;
  website?: string; // honeypot
}

const CORS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", ...CORS },
  });
}

export async function onRequestPost(context: any) {
  try {
    const body = (await context.request.json()) as FormData;
    const { name, email, message } = body || ({} as FormData);
    const business = body.business || body.company || "";
    const budget = body.budget || body.projectType || "";

    if (body.website) return json({ ok: true }, 200);

    if (!name || !email || !message) {
      return json({ error: "Name, email, and message are required." }, 400);
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return json({ error: "Please enter a valid email address." }, 400);
    }

    const resendApiKey = context.env?.RESEND_API_KEY;
    const contactFrom = context.env?.CONTACT_FROM || "hello@veyca.dev";
    const contactTo = context.env?.CONTACT_TO || "hello@veyca.dev";

    // Prefer local Resend if configured on this project.
    if (resendApiKey) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendApiKey}`,
        },
        body: JSON.stringify({
          from: contactFrom,
          to: [contactTo],
          subject: `New contact form submission from ${name}${business ? ` - ${business}` : ""}`,
          reply_to: email,
          text: `Name: ${name}\nEmail: ${email}${business ? `\nCompany/Business: ${business}` : ""}${budget ? `\nProject type/Budget: ${budget}` : ""}\n\nMessage:\n${message}`,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        console.error("Resend API error:", data);
        return json({ error: "Failed to send message. Please try again." }, 500);
      }
      return json({ success: true, data }, 200);
    }

    // Fallback: proxy to the Day Five worker (has Resend configured).
    const upstream = await fetch("https://dayfive.veyca.dev/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message, business, budget, company: business, projectType: budget }),
    });
    const text = await upstream.text();
    let data: unknown;
    try { data = JSON.parse(text); } catch { data = { raw: text }; }
    return new Response(JSON.stringify(data), {
      status: upstream.status,
      headers: { "Content-Type": "application/json", ...CORS },
    });
  } catch (error) {
    console.error("Contact form error:", error);
    return json({ error: "An unexpected error occurred. Please try again." }, 500);
  }
}

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS });
}
