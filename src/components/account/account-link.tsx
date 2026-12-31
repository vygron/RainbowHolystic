import Link from "next/link";
import { Suspense } from "react";
import { sessionToken } from "@/lib/shop/session";

/** "Log in", or "My account" once logged in. */
export function AccountLink({ className }: { className?: string }) {
  return (
    <Suspense fallback={<Link href="/login" className={className}>Log in</Link>}>
      <Current className={className} />
    </Suspense>
  );
}

async function Current({ className }: { className?: string }) {
  const loggedIn = !!(await sessionToken());
  return <Link href={loggedIn ? "/account" : "/login"} className={className}>{loggedIn ? "My account" : "Log in"}</Link>;
}
