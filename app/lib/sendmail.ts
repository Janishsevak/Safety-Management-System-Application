import { transporter } from "./mail";

interface SendMailProps {
  to: string;
  subject: string;
  html: string;
}

export async function sendMail({ to, subject, html }: SendMailProps) {
  await transporter.sendMail({
    from: `"Incident System" <${process.env.MAIL_USER}>`,
    to,
    subject,
    html,
  });
}
