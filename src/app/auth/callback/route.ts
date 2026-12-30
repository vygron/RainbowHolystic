import { finishLogin } from "@/lib/shop";

export const GET = (request: Request) => finishLogin(new URL(request.url).searchParams);
