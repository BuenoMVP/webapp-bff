import nodemailer from 'nodemailer';
import { env } from '../config/env.ts';

const smtpConfigured = Boolean(env.smtpHost && env.smtpFrom);

const transporter = smtpConfigured
  ? nodemailer.createTransport({
      host: env.smtpHost,
      port: env.smtpPort,
      secure: env.smtpSecure,
      ...(env.smtpUser && env.smtpPassword
        ? { auth: { user: env.smtpUser, pass: env.smtpPassword } }
        : {})
    })
  : undefined;

export async function sendEmail(to: string, subject: string, text: string): Promise<void> {
  if (!transporter || !env.smtpFrom) {
    throw new Error('Configure SMTP_HOST e SMTP_FROM para habilitar o envio de emails.');
  }

  await transporter.sendMail({
    from: env.smtpFrom,
    to,
    subject,
    text
  });
}
