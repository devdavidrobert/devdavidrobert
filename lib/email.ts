// Email handling via Next.js API route
import { toast } from "react-hot-toast";

interface EmailParams {
  from_name: string;
  reply_to: string;
  message: string;
}

export const sendEmail = async (params: EmailParams) => {
  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(params)
    });

    if (response.ok) {
      const data = await response.json();
      return { success: true, data };
    } else {
      const errorData = await response.json();
      console.error('API error:', errorData);
      return { success: false, error: errorData.error || 'Failed to send email. Please try again.' };
    }
  } catch (error) {
    console.error('Error sending email:', error);
    return { success: false, error: 'Failed to send email. Please try again later.' };
  }
};
