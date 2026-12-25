// Cloudflare Pages Function: POST /api/contact
// Sends contact form submissions via Resend API to hello@veyca.dev

interface FormData {
  name: string;
  email: string;
  company?: string;
  projectType?: string;
  message: string;
}

export async function onRequestPost(context: any) {
  try {
    const body = (await context.request.json()) as FormData;

    const { name, email, company, projectType, message } = body as any;
    const business = (body as any).business || company;
    const budget = (body as any).budget || projectType;

    // Validate required fields
    if (!name || !email || !message) {
      return new Response(
        JSON.stringify({ error: "Name, email, and message are required." }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return new Response(
        JSON.stringify({ error: "Please enter a valid email address." }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Get Resend API key from environment variables
    const resendApiKey = context.env?.RESEND_API_KEY;
    const contactFrom = context.env?.CONTACT_FROM || "hello@veyca.dev";
    const contactTo = context.env?.CONTACT_TO || "hello@veyca.dev";

    if (!resendApiKey) {
      return new Response(
        JSON.stringify({ error: "Contact form is temporarily unavailable." }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    // Send via Resend API
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${resendApiKey}`,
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
      return new Response(
        JSON.stringify({ error: "Failed to send message. Please try again." }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({ success: true, data }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );

  } catch (error) {
    console.error("Contact form error:", error);
    return new Response(
      JSON.stringify({ error: "An unexpected error occurred. Please try again." }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}