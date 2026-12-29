const CONTACT_TO = "hello@veyca.dev";
const CONTACT_FROM = "contact@contact.veyca.dev";

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}

export default {
  async fetch(request, env) {
    if (request.method !== "POST") return json({ error: "Method not allowed." }, 405);
    if (new URL(request.url).pathname !== "/send") return json({ error: "Not found." }, 404);

    const contentLength = Number(request.headers.get("Content-Length") || 0);
    if (contentLength > 12_000) return json({ error: "Message too large." }, 413);

    let body;
    try {
      body = await request.json();
    } catch {
      return json({ error: "Invalid request." }, 400);
    }

    const name = String(body.name || "").trim().slice(0, 120);
    const email = String(body.email || "").trim().slice(0, 200);
    const company = String(body.company || "").trim().slice(0, 120);
    const projectType = String(body.projectType || "").trim().slice(0, 120);
    const message = String(body.message || "").trim().slice(0, 5000);

    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
      return json({ error: "Invalid contact details." }, 400);
    }

    try {
      await env.EMAIL.send({
        from: CONTACT_FROM,
        to: CONTACT_TO,
        replyTo: email,
        subject: "New veyca.dev contact form message",
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          company ? `Company: ${company}` : "",
          projectType ? `Project type: ${projectType}` : "",
          "",
          "Message:",
          message,
        ].filter(Boolean).join("\n"),
      });
      return json({ ok: true }, 200);
    } catch {
      // Do not log or return the submitted message or provider details.
      return json({ error: "Email delivery failed. Please email hello@veyca.dev directly." }, 502);
    }
  },
};
