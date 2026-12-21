/** Passes contact form entries to the FastAPI backend, which validates and stores them. */
export async function POST(request: Request) {
  const fail = (error: string, status: number) => Response.json({ error }, { status });

  const backend = process.env.ENQUIRY_API_URL;
  if (!backend) {
    console.error("ENQUIRY_API_URL is not set, so an enquiry was not delivered.");
    return fail("We cannot take enquiries through this form right now. Please try again later.", 503);
  }
  try {
    const response = await fetch(new URL("/api/enquiries", backend), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: await request.text(),
      signal: AbortSignal.timeout(10_000),
    });
    if (response.status === 422) return fail("Check your name and email address, then send again.", 422);
    if (!response.ok) throw new Error(`Enquiry backend answered ${response.status}`);
    const { reference } = await response.json();
    return Response.json({ reference });
  } catch (error) {
    console.error(error);
    return fail("We could not send your enquiry. Please try again in a few minutes.", 502);
  }
}
