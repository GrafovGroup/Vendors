import { env } from "cloudflare:workers";
import { operations } from "../api/operations/handler";

export const dynamic = "force-dynamic";

export function GET(request: Request) {
  return operations(request, env);
}

export function POST(request: Request) {
  return operations(request, env);
}
