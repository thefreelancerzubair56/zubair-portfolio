import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body || {};

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { success: false, error: "All fields are required." },
        { status: 400 }
      );
    }

    const user = process.env.EMAIL_USER;
    const pass = process.env.EMAIL_PASS;

    if (!user || !pass) {
      console.error("Email config missing: EMAIL_USER or EMAIL_PASS not set");
      return NextResponse.json(
        { success: false, error: "Email configuration is missing on the server." },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user,
        pass,
      },
    });

    await transporter.sendMail({
      from: user,
      to: "thefreelancerzubair56@gmail.com",
      replyTo: email,
      subject: `Portfolio inquiry: ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111;">
          <h3 style="margin-bottom: 12px;">New portfolio inquiry</h3>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <div style="margin-top: 16px;">
            <strong>Message:</strong>
            <p>${message.replace(/\n/g, "<br />")}</p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown email error";
    console.error("Contact email error:", message);

    const isAuthError = /535|authentication|gmail/i.test(message);

    return NextResponse.json(
      {
        success: false,
        error: isAuthError
          ? "Gmail authentication failed. Please check your App Password and remove spaces from it."
          : "Failed to send email. Please try again.",
      },
      { status: 500 }
    );
  }
}
