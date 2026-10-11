import { getFormspreeEndpoint } from "@/lib/integrations";

export type SubmitResult =
  | { ok: true; mode: "live" | "demo" }
  | { ok: false; error: string };

/**
 * Posts form fields to Formspree when configured; otherwise succeeds in demo mode.
 */
export async function submitLeadForm(
  fields: Record<string, string>,
): Promise<SubmitResult> {
  const endpoint = getFormspreeEndpoint();

  if (!endpoint) {
    return { ok: true, mode: "demo" };
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(fields),
    });

    if (!response.ok) {
      return {
        ok: false,
        error: "Could not send right now. Please call us instead.",
      };
    }

    return { ok: true, mode: "live" };
  } catch {
    return {
      ok: false,
      error: "Network error. Please call us instead.",
    };
  }
}
