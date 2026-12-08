import { healthResponseSchema } from "@/contracts/workflow";
import { isDatabaseConfigured } from "@/db";

export async function GET() {
  const payload = healthResponseSchema.parse({
    status: "ok",
    service: "agentic-web-starter",
    timestamp: new Date().toISOString(),
    database: isDatabaseConfigured() ? "configured" : "not_configured",
  });

  return Response.json(payload, {
    status: 200,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}
