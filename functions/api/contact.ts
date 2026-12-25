interface FormData {
  name?: string;
  email?: string;
  company?: string;
  projectType?: string;
  business?: string;
  budget?: string;
  message?: string;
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
    headers: { "Content-Type": "application/json; charset=utf-8", ...CORS },
  });
}

export async function onRequestPost(context: any) {
  try {
    const body = (await context.request.json()) as FormData;
    const name = String(body.name || "").trim().slice(0, 120);
    const email = String(body.email || "").trim().slice(0, 200);
    const message = String(body.message || "").trim().slice(0, 5000);
    const company = String(body.company || body.business || "").trim().slice(0, 120);
    const projectType = String(body.projectType || body.budget || "").trim().slice(0, 120);

    // Honeypot: bots fill this in.
    if (body.website) return json({ ok: true }, 200);

    if (name.length < 2) return json({ error: "Please add your name." }, 400);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: "Please enter a valid email address." }, 400);
    if (message.length < 10) return json({ error: "Please add a short message (at least 10 characters)." }, 400);

    // 1) Prefer Resend if configured on this Pages project.
    const resendApiKey = context.env?.RESEND_API_KEY;
    const contactFrom = context.env?.CONTACT_FROM || "hello@veyca.dev";
    const contactTo = context.env?.CONTACT_TO || "hello@veyca.dev";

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
          subject: `New contact form submission from ${name}${company ? ` - ${company}` : ""}`,
          reply_to: email,
          text: `Name: ${name}\nEmail: ${email}${company ? `\nCompany: ${company}` : ""}${projectType ? `\nProject type: ${projectType}` : ""}\n\nMessage:\n${message}`,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        console.error("Resend error:", data);
        return json({ error: "Could not send your message right now. Please email hello@veyca.dev directly." }, 502);
      }
      return json({ ok: true }, 200);
    }

    // 2) Fallback: proxy to the Day Five worker (Resend configured there).
    const upstream = await fetch("https://dayfive.veyca.dev/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message, company, projectType, business: company, budget: projectType }),
    });
    const text = await upstream.text();
    let data: unknown;
    try { data = JSON.parse(text); } catch { data = { ok: upstream.ok }; }
    return new Response(JSON.stringify(data), {
      status: upstream.status,
      headers: { "Content-Type": "application/json; charset=utf-8", ...CORS },
    });
  } catch (err) {
    console.error("Contact form error:", err);
    return json({ error: "Something went wrong. Please email hello@veyca.dev directly." }, 500);
  }
}

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS });
}
