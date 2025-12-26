// Email handling with Resend
import { toast } from "react-hot-toast";

interface EmailParams {
  from_name: string;
  reply_to: string;
  message: string;
}

export const sendEmail = async (params: EmailParams) => {
  const apiKey = process.env.NEXT_PUBLIC_RESEND_API_KEY;

  if (!apiKey) {
    console.error('RESEND_API_KEY not found in environment variables');
    return { success: false, error: 'Email service not configured. Please try again later.' };
  }

  const emailData = {
    from: 'Portfolio Contact <onboarding@resend.dev>',
    to: 'info@devdavidrobert.com',
    subject: `New Contact Form Message from ${params.from_name}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333;">New Contact Form Message</h2>
        <div style="background-color: #f9f9f9; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p><strong>From:</strong> ${params.from_name}</p>
          <p><strong>Email:</strong> ${params.reply_to}</p>
          <p><strong>Message:</strong></p>
          <div style="background-color: white; padding: 15px; border-radius: 4px; border-left: 4px solid #007bff;">
            ${params.message.replace(/\n/g, '<br>')}
          </div>
        </div>
        <p style="color: #666; font-size: 14px;">This message was sent from your portfolio website contact form.</p>
      </div>
    `,
    reply_to: params.reply_to,
  };

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(emailData)
    });

    if (response.ok) {
      const data = await response.json();
      return { success: true, data };
    } else {
      const error = await response.text();
      console.error('Resend API error:', error);
      return { success: false, error: 'Failed to send email. Please try again.' };
    }
  } catch (error) {
    console.error('Error sending email:', error);
    return { success: false, error: 'Failed to send email. Please try again later.' };
  }
};
