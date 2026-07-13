import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const {
      name,
      email,
      phone,
      service,
      message,
      type,
    } = await req.json();

    const isContact = type === "contact";

    const subject = isContact
      ? "📩 New Contact Message"
      : "🧠 New Appointment Request";

    const html = isContact
      ? `
        <div style="font-family:Arial,Helvetica,sans-serif;padding:24px;">
          <h2 style="color:#74A12E;">📩 New Contact Message</h2>

          <hr style="margin:20px 0;" />

          <p><strong>👤 Name:</strong> ${name}</p>
          <p><strong>📧 Email:</strong> ${email}</p>
          <p><strong>📱 Phone:</strong> ${phone}</p>

          <h3>💬 Message</h3>
          <p>${message}</p>

          <hr style="margin:20px 0;" />

          <p style="color:#666;font-size:14px;">
            This message was sent from the Contact page of NeuroNest.
          </p>
        </div>
      `
      : `
        <div style="font-family:Arial,Helvetica,sans-serif;padding:24px;">
          <h2 style="color:#74A12E;">🧠 New Appointment Request</h2>

          <hr style="margin:20px 0;" />

          <p><strong>👤 Name:</strong> ${name}</p>
          <p><strong>📧 Email:</strong> ${email}</p>
          <p><strong>📱 Phone:</strong> ${phone}</p>
          <p><strong>🩺 Service:</strong> ${service}</p>

          <h3>💬 Message</h3>
          <p>${message}</p>

          <hr style="margin:20px 0;" />

          <p style="color:#666;font-size:14px;">
            This appointment request was submitted through the NeuroNest website.
          </p>
        </div>
      `;

    const result = await resend.emails.send({
      from: "NeuroNest <onboarding@resend.dev>",
      to: "adamacesupertube99@gmail.com", // change later
      subject,
      html,
    });

    if (result.error) {
      return Response.json(
        {
          success: false,
          error: result.error,
        },
        { status: 500 }
      );
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
      },
      { status: 500 }
    );
  }
}