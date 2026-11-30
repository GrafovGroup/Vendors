import { env } from "cloudflare:workers";
import { receiveRequest } from "./handler";

export function POST(request: Request) {
  return receiveRequest(request, env.DB);
}
