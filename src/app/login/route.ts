import { startLogin } from "@/lib/shop";

/** `prompt=login` always asks for the password: the checkout's "Not you?". */
export function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  return startLogin(params.get("next"), params.get("prompt") === "login");
}
