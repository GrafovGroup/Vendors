import { env } from "cloudflare:workers";
import { issueToken } from "../guard";

export function POST(request: Request) {
  return issueToken(request, env.DB);
}
