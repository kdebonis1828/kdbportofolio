"use server";

import nodemailer from "nodemailer";

export type SendEmailState = {
  error: string | null;
  success: boolean;
  timestamp?: number;
};

export async function sendEmailAction(
  prevState: SendEmailState,
  formData: FormData,
): Promise<SendEmailState> {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const message = formData.get("message") as string;

  if (!name || !email || !message) {
    return { error: "All fields are required.", success: false };
  }

  const { GMAIL_USER, GMAIL_APP_PASSWORD } = process.env;

  if (!GMAIL_USER || !GMAIL_APP_PASSWORD) {
    console.error("Missing Gmail credentials in environment variables.");
    return {
      error: "Server misconfiguration. Please contact support.",
      success: false,
    };
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });

  const mailOptions = {
    from: `"${name}" <${GMAIL_USER}>`,
    to: "kevindebonis18@gmail.com",
    replyTo: email,
    subject: `New Contact Request from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 10px;">
        <h2 style="color: #333;">New Contact Message</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
        <h3 style="color: #555;">Message:</h3>
        <p style="color: #333; line-height: 1.6; white-space: pre-wrap;">${message}</p>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    return { error: null, success: true, timestamp: Date.now() }; // Adding timestamp so useEffect triggers when multiple same responses happen
  } catch (error) {
    console.error("Error sending email:", error);
    return {
      error: "Failed to send the email. Please try again later.",
      success: false,
    };
  }
}
