import { validateContact } from "@/lib/contact";

/**
 * Recebe o formulário e envia por e-mail com a API da Resend.
 * 400 = dados inválidos, 503 = variáveis de ambiente faltando, 502 = falha no envio.
 */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return Response.json({ error: "invalid" }, { status: 400 });

  // Campo escondido preenchido: é robô. Responde OK para ele não insistir.
  if (body.website) return Response.json({ ok: true });

  const data = {
    name: String(body.name ?? ""),
    email: String(body.email ?? "").trim(),
    message: String(body.message ?? ""),
  };
  const errors = validateContact(data);
  if (Object.keys(errors).length > 0) return Response.json({ errors }, { status: 400 });

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM) {
    console.error("Contato: preencha RESEND_API_KEY, CONTACT_TO e CONTACT_FROM.");
    return Response.json({ error: "unavailable" }, { status: 503 });
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: CONTACT_TO,
        reply_to: data.email,
        subject: `Portfolio: ${data.name.replace(/\s+/g, " ").trim()}`,
        text: `${data.name} <${data.email}>\n\n${data.message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`Resend respondeu ${response.status}`);
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Contato:", error);
    return Response.json({ error: "failed" }, { status: 502 });
  }
}
