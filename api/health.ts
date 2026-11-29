declare const process: { env: Record<string, string | undefined> };

export async function GET(): Promise<Response> {
  const apiKey = process.env.GEMINI_API_KEY;
  return Response.json({
    status: 'ok',
    geminiConfigured: Boolean(apiKey && apiKey !== 'MY_GEMINI_API_KEY'),
  });
}
