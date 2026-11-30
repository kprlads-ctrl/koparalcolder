import { parseEnquiry } from "@/data/enquiry";

export async function POST(request: Request) {
  const type = request.headers.get("content-type");
  const length = Number(request.headers.get("content-length") ?? 0);
  if (type?.split(";")[0] !== "application/json" || length > 16000) return Response.json({ status: "invalid" }, { status: 400 });
  const body = await request.text();
  if (body.length > 5000) return Response.json({ status: "invalid" }, { status: 400 });
  let input: unknown;
  try { input = JSON.parse(body); } catch { return Response.json({ status: "invalid" }, { status: 400 }); }
  const enquiry = parseEnquiry(input);
  if (!enquiry) return Response.json({ status: "invalid" }, { status: 400 });

  const endpoint = process.env.CONTACT_WEBHOOK_URL;
  const token = process.env.CONTACT_WEBHOOK_TOKEN;
  const privacy = process.env.CONTACT_PRIVACY_URL;
  if (!endpoint?.startsWith("https://") || !token || !privacy?.startsWith("https://")) {
    return Response.json({ status: "unavailable" }, { status: 503 });
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${token}` },
      body: JSON.stringify(enquiry),
      signal: AbortSignal.timeout(8000),
      redirect: "error",
    });
    if (response.ok) return Response.json({ status: "sent" });
  } catch {
    // Keep provider errors and user details out of the response.
  }
  return Response.json({ status: "delivery_error" }, { status: 502 });
}

