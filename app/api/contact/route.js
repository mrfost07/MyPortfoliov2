import axios from 'axios';
import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { clientKey, rateLimit } from '@/utils/rate-limit';
import { verifyCaptcha } from '@/utils/verify-captcha';

// Mirrors the maxLength on the form so a crafted request can't post a novel.
const LIMITS = { name: 100, email: 100, message: 500 };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(payload) {
  if (!payload || typeof payload !== 'object') return 'Invalid request body.';

  for (const field of ['name', 'email', 'message']) {
    const value = payload[field];
    if (typeof value !== 'string' || value.trim().length === 0) {
      return 'All fields are required.';
    }
    if (value.length > LIMITS[field]) {
      return `${field} is too long.`;
    }
  }

  if (!EMAIL_PATTERN.test(payload.email)) return 'Please provide a valid email.';
  // Header injection guard — replyTo is built from this value.
  if (/[\r\n]/.test(payload.email) || /[\r\n]/.test(payload.name)) {
    return 'Please provide a valid email.';
  }

  return null;
}

// Create and configure Nodemailer transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  host: 'smtp.gmail.com',
  port: 587,
  secure: false, 
  auth: {
    user: process.env.EMAIL_ADDRESS,
    pass: process.env.GMAIL_PASSKEY, 
  },
});

// Helper function to send a message via Telegram
async function sendTelegramMessage(token, chat_id, message) {
  const url = `https://api.telegram.org/bot${token}/sendMessage`;
  try {
    const res = await axios.post(url, {
      text: message,
      chat_id,
    });
    return res.data.ok;
  } catch (error) {
    console.error('Error sending Telegram message:', error.response?.data || error.message);
    return false;
  }
};

// Visitor input goes straight into the email body, so escape it first
const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

// HTML email template
const generateEmailTemplate = (rawName, rawEmail, rawMessage) => `
  <div style="font-family: Arial, sans-serif; color: #333; padding: 20px; background-color: #f4f4f4;">
    <div style="max-width: 600px; margin: auto; background-color: #fff; padding: 20px; border-radius: 8px; box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);">
      <h2 style="color: #007BFF;">New Message Received</h2>
      <p><strong>Name:</strong> ${escapeHtml(rawName)}</p>
      <p><strong>Email:</strong> ${escapeHtml(rawEmail)}</p>
      <p><strong>Message:</strong></p>
      <blockquote style="border-left: 4px solid #007BFF; padding-left: 10px; margin-left: 0;">
        ${escapeHtml(rawMessage)}
      </blockquote>
      <p style="font-size: 12px; color: #888;">Click reply to respond to the sender.</p>
    </div>
  </div>
`;

// Helper function to send an email via Nodemailer
async function sendEmail(payload, message) {
  const { name, email, message: userMessage } = payload;
  
  const mailOptions = {
    from: "Portfolio", 
    to: process.env.EMAIL_ADDRESS, 
    subject: `New Message From ${name}`, 
    text: message, 
    html: generateEmailTemplate(name, email, userMessage), 
    replyTo: email, 
  };
  
  try {
    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error('Error while sending email:', error.message);
    return false;
  }
};

export async function POST(request) {
  try {
    // 5 messages per IP per 10 minutes.
    const limit = rateLimit(`contact:${clientKey(request)}`, { limit: 5, windowMs: 600_000 });
    if (!limit.ok) {
      return NextResponse.json({
        success: false,
        message: 'Too many messages. Please try again later.',
      }, { status: 429, headers: { 'Retry-After': String(limit.retryAfter) } });
    }

    const payload = await request.json();

    const invalid = validate(payload);
    if (invalid) {
      return NextResponse.json({ success: false, message: invalid }, { status: 400 });
    }

    // Bot gate. Skipped only when no secret is configured, so local dev and
    // existing deployments without the key keep working.
    if (process.env.RECAPTCHA_SECRET_KEY) {
      const captcha = await verifyCaptcha(payload.captchaToken);
      if (!captcha.ok) {
        return NextResponse.json({
          success: false,
          message: captcha.reason === 'unreachable'
            ? 'Could not verify you are human. Please try again.'
            : 'Captcha verification failed. Please try again.',
        }, { status: captcha.reason === 'unreachable' ? 502 : 400 });
      }
    }

    const { name, email, message: userMessage } = payload;
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chat_id = process.env.TELEGRAM_CHAT_ID;

    if (!token || !chat_id) {
      // Don't tell the caller which credential is missing.
      console.error('Contact route misconfigured: TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID unset.');
      return NextResponse.json({
        success: false,
        message: 'Messaging is not configured right now.',
      }, { status: 503 });
    }

    const message = `New message from ${name}\n\nEmail: ${email}\n\nMessage:\n\n${userMessage}\n\n`;

    // Send Telegram message
    const telegramSuccess = await sendTelegramMessage(token, chat_id, message);

    // Send email
    const emailSuccess = await sendEmail(payload, message);

    if (telegramSuccess && emailSuccess) {
      return NextResponse.json({
        success: true,
        message: 'Message and email sent successfully!',
      }, { status: 200 });
    }

    return NextResponse.json({
      success: false,
      message: 'Failed to send message or email.',
    }, { status: 500 });
  } catch (error) {
    console.error('API Error:', error.message);
    return NextResponse.json({
      success: false,
      message: 'Server error occurred.',
    }, { status: 500 });
  }
};