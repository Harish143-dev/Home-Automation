import nodemailer from 'nodemailer';
import { env } from '../config/env';

type MailTransporter = ReturnType<typeof nodemailer.createTransport>;
let transporter: MailTransporter | null = null;

const getTransporter = () => {
  if (!transporter) {
    if (!env.SMTP_HOST || !env.SMTP_USER || !env.SMTP_PASS) {
      return null;
    }
    transporter = nodemailer.createTransport({
      host: env.SMTP_HOST,
      port: env.SMTP_PORT,
      secure: env.SMTP_SECURE,
      auth: {
        user: env.SMTP_USER,
        pass: env.SMTP_PASS,
      },
    });
  }
  return transporter;
};

export const sendLeadEmail = async (leadData: {
  name: string;
  email: string;
  phone?: string | null;
  message: string;
  inquiryType?: string;
}) => {
  const mailClient = getTransporter();
  if (!mailClient || !env.ADMIN_EMAIL) {
    console.warn('[EmailService] SMTP not fully configured. Skipping email notification.');
    return false;
  }

  try {
    const info = await mailClient.sendMail({
      from: `"AT Smart Living Portal" <${env.SMTP_USER}>`,
      to: env.ADMIN_EMAIL,
      subject: `[New Lead] ${leadData.inquiryType || 'General'} - ${leadData.name}`,
      text: `New Lead Details:
Name: ${leadData.name}
Email: ${leadData.email}
Phone: ${leadData.phone || 'N/A'}
Inquiry Type: ${leadData.inquiryType || 'General'}

Message:
${leadData.message}`,
    });

    console.log('[EmailService] Notification sent:', info.messageId);
    return true;
  } catch (error) {
    console.error('[EmailService] Error sending lead email:', error);
    return false;
  }
};

export const sendCareerEmail = async (appData: {
  name: string;
  email: string;
  phone?: string | null;
  experience: string;
  position: string;
  message?: string | null;
  resumeUrl?: string | null;
}) => {
  const mailClient = getTransporter();
  if (!mailClient || !env.ADMIN_EMAIL) {
    return false;
  }

  try {
    const info = await mailClient.sendMail({
      from: `"AT Smart Living Portal" <${env.SMTP_USER}>`,
      to: env.ADMIN_EMAIL,
      subject: `[Job Application] ${appData.position} - ${appData.name}`,
      text: `New Career Application:
Candidate: ${appData.name}
Position: ${appData.position}
Experience: ${appData.experience}
Email: ${appData.email}
Phone: ${appData.phone || 'N/A'}
Resume: ${appData.resumeUrl || 'N/A'}

Message:
${appData.message || 'N/A'}`,
    });

    console.log('[EmailService] Career notification sent:', info.messageId);
    return true;
  } catch (error) {
    console.error('[EmailService] Error sending career email:', error);
    return false;
  }
};
