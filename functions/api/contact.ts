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

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}

export async function onRequestPost(context: any) {
  try {
    const origin = context.request.headers.get("Origin");
    if (origin && origin !== new URL(context.request.url).origin) {
      return json({ error: "Please submit this form from the same website." }, 403);
    }

    const contentLength = Number(context.request.headers.get("Content-Length") || 0);
    if (contentLength > 12_000) {
      return json({ error: "Your message is too long. Please shorten it and try again." }, 413);
    }

    let body: FormData;
    try {
      body = (await context.request.json()) as FormData;
    } catch {
      return json({ error: "The form submission could not be read. Please try again." }, 400);
    }

    const name = String(body.name || "").trim().slice(0, 120);
    const email = String(body.email || "").trim().slice(0, 200);
    const message = String(body.message || "").trim().slice(0, 5000);
    const company = String(body.company || body.business || "").trim().slice(0, 120);
    const projectType = String(body.projectType || body.budget || "").trim().slice(0, 120);

    // Honeypot: bots fill this in. Return success without sending or storing anything.
    if (body.website) return json({ ok: true }, 200);

    if (name.length < 2) return json({ error: "Please add your name." }, 400);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return json({ error: "Please enter a valid email address." }, 400);
    }
    if (message.length < 10) return json({ error: "Please add a short message (at least 10 characters)." }, 400);

    const mailer = context.env?.CONTACT_MAILER;
    if (mailer && typeof mailer.fetch === "function") {
      const delivery = await mailer.fetch("https://contact-mailer.internal/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, projectType, message }),
      });

      if (!delivery.ok) {
        return json({ error: "Could not send your message right now. Please email hello@veyca.dev directly." }, 502);
      }
      return json({ ok: true }, 200);
    }

    // Keep Resend as a fallback for environments where an API key is already configured.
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
          subject: "New veyca.dev contact form message",
          reply_to: email,
          text: `Name: ${name}\nEmail: ${email}${company ? `\nCompany: ${company}` : ""}${projectType ? `\nProject type: ${projectType}` : ""}\n\nMessage:\n${message}`,
        }),
      });
      if (!res.ok) {
        return json({ error: "Could not send your message right now. Please email hello@veyca.dev directly." }, 502);
      }
      return json({ ok: true }, 200);
    }

    return json(
      { error: "Email delivery is not configured. Please email hello@veyca.dev directly." },
      503,
    );
  } catch (err) {
    console.error("Contact form error:", err);
    return json({ error: "Something went wrong. Please email hello@veyca.dev directly." }, 500);
  }
}

export async function onRequestOptions(context: any) {
  const origin = context.request.headers.get("Origin");
  if (origin && origin !== new URL(context.request.url).origin) {
    return json({ error: "Please submit this form from the same website." }, 403);
  }
  return new Response(null, { status: 204 });
}
