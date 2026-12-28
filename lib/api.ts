const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ||
  "https://leadsoftwares-backend-production.up.railway.app"
).replace(/\/+$/, "");

/** Sends a form to the Lead Softwares backend and throws if it is not accepted. */
export async function postForm(
  endpoint: "contact-request" | "quote-request" | "job",
  body: unknown,
): Promise<{ message?: string }> {
  const response = await fetch(`${API_URL}/api/v1/${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(`Form was not accepted (${response.status})`);
  }
  return data;
}

export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}
