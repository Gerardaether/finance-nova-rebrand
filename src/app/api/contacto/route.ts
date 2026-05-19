import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  const { nombre, empresa, email, telefono, mensaje } = await req.json();

  if (!nombre || !empresa || !email || !mensaje) {
    return NextResponse.json({ error: "Faltan campos obligatorios." }, { status: 400 });
  }

  const { error } = await resend.emails.send({
    from: "Formulario Web <onboarding@resend.dev>",
      to: "gerardo.garcia@aethernova.ai",
    replyTo: email,
    subject: `Nuevo mensaje de contacto — ${nombre} (${empresa})`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #1a1a2e;">
        <div style="background: #0a0a1a; padding: 32px; border-radius: 12px 12px 0 0;">
          <p style="color: #C9A84C; font-size: 12px; letter-spacing: 0.15em; text-transform: uppercase; margin: 0 0 8px;">Financenova · Formulario Web</p>
          <h1 style="color: #ffffff; font-size: 22px; margin: 0;">Nuevo mensaje de contacto</h1>
        </div>
        <div style="background: #111127; padding: 32px; border-radius: 0 0 12px 12px; border: 1px solid #2a2a4a; border-top: none;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #2a2a4a; color: #8888aa; font-size: 13px; width: 30%;">Nombre</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #2a2a4a; color: #ffffff; font-size: 14px;">${nombre}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #2a2a4a; color: #8888aa; font-size: 13px;">Empresa</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #2a2a4a; color: #ffffff; font-size: 14px;">${empresa}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #2a2a4a; color: #8888aa; font-size: 13px;">Email</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #2a2a4a; color: #C9A84C; font-size: 14px;"><a href="mailto:${email}" style="color: #C9A84C;">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #2a2a4a; color: #8888aa; font-size: 13px;">Teléfono</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #2a2a4a; color: #ffffff; font-size: 14px;">${telefono || "—"}</td>
            </tr>
          </table>
          <div style="margin-top: 24px;">
            <p style="color: #8888aa; font-size: 12px; text-transform: uppercase; letter-spacing: 0.12em; margin: 0 0 10px;">Mensaje</p>
            <p style="color: #e0e0f0; font-size: 15px; line-height: 1.7; margin: 0; white-space: pre-wrap;">${mensaje}</p>
          </div>
          <div style="margin-top: 32px; padding-top: 20px; border-top: 1px solid #2a2a4a;">
            <p style="color: #55556a; font-size: 12px; margin: 0;">Responde directamente a este email para contactar con ${nombre}.</p>
          </div>
        </div>
      </div>
    `,
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
