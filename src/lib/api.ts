const API_BASE = import.meta.env.VITE_API_URL || "/api";

export type ContactResponse = {
  success: boolean;
  ownerNotified?: boolean;
  autoReplySent?: boolean;
  whatsappSent?: boolean;
};

export async function sendContactForm(formData: {
  name: string;
  email: string;
  message: string;
}): Promise<ContactResponse> {
  const res = await fetch(`${API_BASE}/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  });
  if (!res.ok) throw new Error("Failed to send message");
  return res.json();
}
