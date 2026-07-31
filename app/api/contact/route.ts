import { NextResponse } from "next/server";

type ContactPayload = {
  name?: string;
  email?: string;
  message?: string;
};

export async function POST(request: Request) {
  const body: ContactPayload = await request.json();
  const { name, email, message } = body;

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Name, email, and message are required." },
      { status: 400 }
    );
  }

  // TODO: wire this up to a real email service (e.g. Resend, SendGrid,
  // or Formspree) using environment variables. For now, submissions are
  // just logged server-side so the form is functional end-to-end.
  console.log("New contact form submission:", { name, email, message });

  return NextResponse.json({ ok: true });
}
