import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

type ContactRequestBody = {
  name?: string;
  email?: string;
  message?: string;
  company?: string;
};

type ValidationError = {
  ok: false;
  message: string;
};

type ValidationBot = {
  ok: true;
  bot: true;
};

type ValidationSuccess = {
  ok: true;
  bot: false;
  name: string;
  email: string;
  message: string;
};

type ValidationResult = ValidationError | ValidationBot | ValidationSuccess;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(input: string) {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function validatePayload(payload: ContactRequestBody): ValidationResult {
  const name = payload.name?.trim() ?? "";
  const email = payload.email?.trim() ?? "";
  const message = payload.message?.trim() ?? "";
  const company = payload.company?.trim() ?? "";

  if (company.length > 0) {
    return { ok: true, bot: true };
  }

  if (name.length < 2 || name.length > 80) {
    return { ok: false, message: "Nama harus di antara 2 sampai 80 karakter." };
  }

  if (!EMAIL_PATTERN.test(email) || email.length > 120) {
    return { ok: false, message: "Email tidak valid." };
  }

  if (message.length < 10 || message.length > 2000) {
    return {
      ok: false,
      message: "Pesan harus di antara 10 sampai 2000 karakter.",
    };
  }

  return { ok: true, name, email, message, bot: false };
}

export async function POST(request: Request) {
  let payload: ContactRequestBody;

  try {
    payload = (await request.json()) as ContactRequestBody;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Format request tidak valid." },
      { status: 400 },
    );
  }

  const validated = validatePayload(payload);

  if (!validated.ok) {
    return NextResponse.json(
      { ok: false, message: validated.message },
      { status: 400 },
    );
  }

  if (validated.bot) {
    return NextResponse.json({ ok: true, message: "Pesan diterima." });
  }

  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = Number(process.env.SMTP_PORT ?? "587");
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const contactTo = process.env.CONTACT_TO_EMAIL;
  const contactFrom = process.env.CONTACT_FROM_EMAIL ?? smtpUser;

  if (
    !smtpHost ||
    Number.isNaN(smtpPort) ||
    !smtpUser ||
    !smtpPass ||
    !contactTo ||
    !contactFrom
  ) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Email service belum dikonfigurasi. Lengkapi variabel SMTP di server.",
      },
      { status: 500 },
    );
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: process.env.SMTP_SECURE === "true" || smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const subject = `Pesan baru portfolio dari ${validated.name}`;
    const sentAt = new Date().toLocaleString("id-ID", {
      dateStyle: "long",
      timeStyle: "medium",
      timeZone: "Asia/Jakarta",
    });

    const safeName = escapeHtml(validated.name);
    const safeEmail = escapeHtml(validated.email);
    const safeMessage = escapeHtml(validated.message).replaceAll("\n", "<br/>");

    await transporter.sendMail({
      from: contactFrom,
      to: contactTo,
      replyTo: validated.email,
      subject,
      text: [
        "Pesan baru dari form portfolio",
        "",
        `Nama: ${validated.name}`,
        `Email: ${validated.email}`,
        `Waktu: ${sentAt}`,
        "",
        "Pesan:",
        validated.message,
      ].join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111;">
          <h2 style="margin:0 0 12px;">Pesan baru dari form portfolio</h2>
          <p style="margin:0 0 4px;"><strong>Nama:</strong> ${safeName}</p>
          <p style="margin:0 0 4px;"><strong>Email:</strong> ${safeEmail}</p>
          <p style="margin:0 0 16px;"><strong>Waktu:</strong> ${escapeHtml(sentAt)}</p>
          <p style="margin:0;"><strong>Pesan:</strong></p>
          <p style="margin:8px 0 0;">${safeMessage}</p>
        </div>
      `,
    });

    return NextResponse.json({
      ok: true,
      message: "Pesan berhasil dikirim. Terima kasih sudah menghubungi saya.",
    });
  } catch (error) {
    console.error("Contact form send error:", error);
    return NextResponse.json(
      { ok: false, message: "Terjadi kesalahan saat mengirim pesan." },
      { status: 500 },
    );
  }
}
