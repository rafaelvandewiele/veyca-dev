import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));

  const { name, email, company, projectType, message } = body;

  // Basic validation
  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Name, email, and message are required." },
      { status: 400 }
    );
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  // Resend API configuration
  const resendApiKey = process.env.RESEND_API_KEY;
  const contactFrom = process.env.CONTACT_FROM || "hello@veyca.dev";
  const contactTo = process.env.CONTACT_TO || "hello@veyca.dev";

  if (!resendApiKey) {
    console.error("RESEND_API_KEY not configured");
    return NextResponse.json(
      { error: "Contact form is temporarily unavailable. Please try again later." },
      { status: 500 }
    );
  }

  try {
    const res = await fetch(`https://api.resend.com emails`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${resendApiKey}`,
      },
      body: JSON.stringify({
        from: contactFrom,
        to: contactTo,
        subject: `New contact form submission from ${name}`,
        reply_to: email,
        text: `Message from ${name} (${email})${company ? `\nCompany: ${company}` : ""}\n\n${message}`,
      }),
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      console.error("Resend API error:", data);
      return NextResponse.json(
        { error: "Failed to send message. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}