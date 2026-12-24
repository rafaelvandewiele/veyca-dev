// Contact form API route for veyca.dev
// Sends submissions via Resend API to hello@veyca.dev
//
// This route is enabled when RESEND_API_KEY is set in the environment.
// Without it, the form falls back to opening a mailto: link.

import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { name, email, company, projectType, message } = body || {};

    // Validate required fields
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

    // Check if Resend API key is configured
    const resendApiKey = process.env.RESEND_API_KEY;
    const contactFrom = process.env.CONTACT_FROM || "hello@veyca.dev";
    const contactTo = process.env.CONTACT_TO || "hello@veyca.dev";

    if (!resendApiKey) {
      // Return a success response that will trigger the mailto fallback on the client
      // or we can redirect to mailto
      return NextResponse.json(
        { 
          success: false, 
          fallback: "mailto:hello@veyca.dev?subject=New%20contact%20form%20submission&body=Name:%20%7C%20Email:%20%7C%20Message:%20%7C",
          message: "Resend not configured - form submission skipped"
        },
        { status: 200 }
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
        to: contactTo,
        subject: `New contact form submission from ${name}`,
        reply_to: email,
        text: `Message from ${name} (${email})${company ? `\nCompany: ${company}` : ""}\n\n${message}`,
      }),
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      console.error("Resend API error:", data);
      // Fallback: return error but don't break the form
      return NextResponse.json(
        { error: "Failed to send message via email service. Please try again or email directly." },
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