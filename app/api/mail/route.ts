import nodemailer from "nodemailer";
import { ContactFormSchema } from "@/schemas/schemas";

const errorResponse = (status: number) =>
  Response.json({ error: "Error al enviar el correo" }, { status });

export async function POST(req: Request) {
  const user = process.env.EMAIL_USER;
  const pass = process.env.GOOGLE_APP_PASSWORD;
  if (!user || !pass) {
    console.error("Error enviando correo: faltan EMAIL_USER o GOOGLE_APP_PASSWORD");
    return errorResponse(500);
  }

  // Never trust the client: validate again with the same schema the form uses.
  const parsed = ContactFormSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return errorResponse(400);
  }
  const { name, email, phone, message } = parsed.data;

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user, pass },
    });

    await transporter.sendMail({
      // Gmail only sends as the authenticated account; the visitor goes in
      // Reply-To so that "Reply" answers them directly.
      from: user,
      replyTo: email,
      to: user,
      // Only header built from free text: drop line breaks (header injection).
      subject: `Mensaje de ${name.replace(/[\r\n]+/g, " ")}`,
      text: `
Nuevo mensaje desde el formulario de contacto:

Nombre: ${name}
Correo: ${email}
Teléfono: ${phone}

Mensaje:
${message}
      `,
    });

    return Response.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Error enviando correo:", error);
    return errorResponse(500);
  }
}
