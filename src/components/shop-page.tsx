import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

/** The frame of the cart and account pages. */
export function ShopPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="wrap min-h-[60vh] py-12 sm:py-16">
        <h1 className="h2 mb-8">{title}</h1>
        {children}
      </main>
      <SiteFooter />
    </>
  );
}

export const Notice = ({ children }: { children: React.ReactNode }) => <p role="status" className="mb-8 rounded-2xl bg-butter px-5 py-4 font-semibold">{children}</p>;

/** A normal link: /login leaves this website for the shared login page. */
export function LoginPrompt({ next, children }: { next: string; children: React.ReactNode }) {
  return (
    <>
      <p>{children}</p>
      <a href={`/login?next=${encodeURIComponent(next)}`} className="btn btn-primary mt-6">Log in or sign up</a>
      <p className="mt-4 text-base text-lake-soft">One account works on Rainbow Holystic and Siddhi Buddhi.</p>
    </>
  );
}
