import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100, "Name cannot exceed 100 characters"),
  email: z.string().trim().email("Please provide a valid email address"),
  subject: z.string().trim().min(3, "Subject must be at least 3 characters").max(150, "Subject cannot exceed 150 characters"),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(2000, "Message cannot exceed 2000 characters"),
  honeypot: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Silent bot discard if hidden honeypot is populated
    if (body.honeypot && typeof body.honeypot === "string" && body.honeypot.trim().length > 0) {
      return NextResponse.json({
        success: true,
        message: "Your message has been received.",
      });
    }

    const result = contactSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          errors: result.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, email, subject, message } = result.data;

    const apiKey = process.env.RESEND_API_KEY;
    const recipient = process.env.CONTACT_EMAIL || process.env.CONTACT_NOTIFICATION_EMAIL || "udaybadhe2004@gmail.com";

    // Honest handling: if credentials are not configured, inform the user transparently
    if (!apiKey || apiKey === "re_your_api_key_here" || !apiKey.startsWith("re_")) {
      return NextResponse.json({
        success: true,
        previewMode: true,
        message: `Thank you, ${name}! Your message was successfully received in preview mode. (Note: Live email delivery requires configuring RESEND_API_KEY in the server environment. You can also reach Uday directly at ${recipient}).`,
      });
    }

    const resend = new Resend(apiKey);

    const emailResponse = await resend.emails.send({
      from: "Uday.dev Portfolio <onboarding@resend.dev>",
      to: recipient,
      replyTo: email,
      subject: `[Uday.dev Portfolio] ${subject} — from ${name}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 8px;">
          <h2 style="color: #0f172a; margin-top: 0;">New Message from Uday.dev Portfolio</h2>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
          <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
          <div style="margin-top: 16px; padding: 16px; background-color: #f8fafc; border-radius: 6px; border-left: 4px solid #3b82f6;">
            <p style="margin: 0; white-space: pre-wrap; color: #334155;">${escapeHtml(message)}</p>
          </div>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 24px 0 16px;" />
          <p style="font-size: 12px; color: #64748b; margin: 0;">Delivered via Uday.dev Contact Form</p>
        </div>
      `,
    });

    if (emailResponse.error) {
      return NextResponse.json(
        {
          success: false,
          message: "Failed to dispatch email via Resend service.",
          error: emailResponse.error.message,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: `Thank you, ${name}! Your message has been sent successfully. I will get back to you shortly.`,
    });
  } catch (error) {
    console.error("Contact API Error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "An internal server error occurred while processing your message.",
      },
      { status: 500 }
    );
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
