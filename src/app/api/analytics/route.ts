import { recordAnalyticsEvent } from "../../server/analytics.ts";

export async function POST(request: Request) {
  return recordAnalyticsEvent(request);
}
