import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";
import { z } from "zod";
import { PROFILE } from "@/data/portfolio";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(120),
  email: z.string().trim().email("Valid email is required").max(160),
  subject: z.string().trim().min(2, "Subject is required").max(160),
  service: z.string().trim().max(80).optional(),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(4000),
  website: z.string().optional(), // honeypot
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ||
            "Please check the form fields and try again.",
        },
        { status: 400 }
      );
    }

    const { name, email, subject, service, message, website } = parsed.data;

    // Silent honeypot success for bots
    if (website && website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        message: "Signal received. Thank you for reaching out.",
      });
    }

    const record = {
      timestamp: new Date().toISOString(),
      name,
      email,
      subject,
      service: service || "General Inquiry",
      message,
    };

    // 1. Optional Resend email delivery when configured via environment variables
    const resendKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || PROFILE.email;
    const fromEmail = process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev";

    if (resendKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: `Portfolio Signal <${fromEmail}>`,
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio · ${record.service}] ${subject}`,
          text: `From: ${name} <${email}>\nService: ${record.service}\nSubject: ${subject}\n\n${message}`,
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          {
            error: `Email delivery service returned an error. Please email ${PROFILE.email} directly.`,
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        delivered: "email",
        message: `Message transmitted to Dheeraj (${toEmail}). Expect a reply soon.`,
      });
    }

    // 2. Local archive fallback (works on local Node servers; safely catches read-only serverless FS)
    try {
      const dataDir = path.join(process.cwd(), "data");
      fs.mkdirSync(dataDir, { recursive: true });
      fs.appendFileSync(
        path.join(dataDir, "messages.jsonl"),
        `${JSON.stringify(record)}\n`,
        "utf8"
      );
      return NextResponse.json({
        ok: true,
        delivered: "local-log",
        message: `Your message has been logged locally. For immediate email delivery without RESEND_API_KEY configured, you can also reach ${PROFILE.email}.`,
      });
    } catch {
      return NextResponse.json(
        {
          error: `No email provider (RESEND_API_KEY) is configured in this deployment. Please email ${PROFILE.email} or call ${PROFILE.phone} directly.`,
        },
        { status: 503 }
      );
    }
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Please try again." },
      { status: 400 }
    );
  }
}
