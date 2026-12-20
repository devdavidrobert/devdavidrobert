interface EmailParams {
  from_name: string;
  reply_to: string;
  message: string;
  website?: string;
}

export const sendEmail = async (params: EmailParams) => {
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(params),
    });

    const payload = await response.json().catch(() => ({}));

    if (response.ok) {
      return { success: true };
    }

    return {
      success: false,
      error: payload.error || "Failed to send email. Please try again.",
    };
  } catch {
    return {
      success: false,
      error: "Failed to send email. Please try again later.",
    };
  }
};
