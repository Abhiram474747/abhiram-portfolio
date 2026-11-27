/**
 * Contact form endpoint.
 *
 * It only reports success when an email provider actually accepted the message.
 * Configure ONE of these in .env.local (see .env.example):
 *   - RESEND_API_KEY          (https://resend.com) — recommended
 *   - WEB3FORMS_ACCESS_KEY    (https://web3forms.com)
 * If neither is set the endpoint answers 503, and the form shows an honest error + mailto fallback.
 */
import { profile } from "@/data/profile";

const MAX = { name: 100, email: 200, subject: 150, message: 4000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Very small in-memory rate limit (per server instance). Use a shared store if you scale out.
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > LIMIT;
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const json = (body: Record<string, unknown>, status = 200) => Response.json(body, { status });

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip)) {
    return json({ ok: false, error: "Too many messages in a short time. Please try again later." }, 429);
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  // Honeypot: real visitors never fill this in. Pretend success so bots learn nothing.
  if (typeof body.company === "string" && body.company.trim() !== "") {
    return json({ ok: true });
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const subject = String(body.subject ?? "").trim();
  const message = String(body.message ?? "").trim();

  if (name.length < 2 || name.length > MAX.name) return json({ ok: false, error: "Please enter your name." }, 400);
  if (!EMAIL_RE.test(email) || email.length > MAX.email)
    return json({ ok: false, error: "Please enter a valid email address." }, 400);
  if (subject.length < 3 || subject.length > MAX.subject)
    return json({ ok: false, error: "Please add a subject." }, 400);
  if (message.length < 10 || message.length > MAX.message)
    return json({ ok: false, error: "Please write a message of at least 10 characters." }, 400);
  // Block header injection through single-line fields
  if (/[\r\n]/.test(name + email + subject)) return json({ ok: false, error: "Invalid characters in form." }, 400);

  const to = process.env.CONTACT_TO_EMAIL || profile.email;
  const resendKey = process.env.RESEND_API_KEY;
  const web3Key = process.env.WEB3FORMS_ACCESS_KEY;

  if (!resendKey && !web3Key) {
    return json(
      {
        ok: false,
        code: "not_configured",
        error: "The contact form isn't connected to an email service yet, so your message was not sent.",
      },
      503,
    );
  }

  try {
    if (resendKey) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { authorization: `Bearer ${resendKey}`, "content-type": "application/json" },
        body: JSON.stringify({
          from: process.env.RESEND_FROM || "Portfolio Contact <onboarding@resend.dev>",
          to: [to],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          html: `<p><strong>From:</strong> ${esc(name)} &lt;${esc(email)}&gt;</p><p><strong>Subject:</strong> ${esc(subject)}</p><hr/><p style="white-space:pre-wrap">${esc(message)}</p>`,
          text: `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
        }),
        signal: AbortSignal.timeout(10000),
      });
      if (!res.ok) throw new Error(`Resend ${res.status}`);
    } else {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify({
          access_key: web3Key,
          name,
          email,
          subject: `[Portfolio] ${subject}`,
          message,
        }),
        signal: AbortSignal.timeout(10000),
      });
      const data = (await res.json().catch(() => null)) as { success?: boolean } | null;
      if (!res.ok || !data?.success) throw new Error(`Web3Forms ${res.status}`);
    }
    return json({ ok: true });
  } catch (err) {
    console.error("[contact] delivery failed:", err instanceof Error ? err.message : err);
    return json({ ok: false, error: "Your message couldn't be delivered. Please try again, or email me directly." }, 502);
  }
}
