import { Resend } from 'resend';
import {
  getVerificationEmailTemplate,
  getPasswordResetEmailTemplate,
  getWelcomeEmailTemplate
} from './email-templates';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendVerificationEmail(
  email: string,
  name: string,
  token: string
): Promise<void> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  const verificationUrl = `${baseUrl}/verify-email?token=${token}`;

  try {
    const template = getVerificationEmailTemplate(name, verificationUrl);

    await resend.emails.send({
      from: 'Cartiqo <onboarding@resend.dev>',
      to: email,
      subject: template.subject,
      html: template.html,
    });
  } catch (error) {
    console.error('Failed to send verification email:', error);
    throw new Error('Failed to send verification email');
  }
}

export async function sendPasswordResetEmail(
  email: string,
  name: string,
  token: string
): Promise<void> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  const resetUrl = `${baseUrl}/reset-password?token=${token}`;

  try {
    const template = getPasswordResetEmailTemplate(name, resetUrl);

    await resend.emails.send({
      from: 'Cartiqo <onboarding@resend.dev>',
      to: email,
      subject: template.subject,
      html: template.html,
    });
  } catch (error) {
    console.error('Failed to send password reset email:', error);
    throw new Error('Failed to send password reset email');
  }
}

export async function sendWelcomeEmail(
  email: string,
  name: string
): Promise<void> {
  try {
    const template = getWelcomeEmailTemplate(name);

    await resend.emails.send({
      from: 'Cartiqo <onboarding@resend.dev>',
      to: email,
      subject: template.subject,
      html: template.html,
    });
  } catch (error) {
    console.error('Failed to send welcome email:', error);
    // Don't throw error for welcome email - it's non-critical
  }
}
