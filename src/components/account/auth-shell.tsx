import Image from "next/image";
import { PageFrame } from "@/components/layout/page-frame";
import { accountArt } from "@/lib/shop/config";
import "@/styles/shop.css";

/** Log in and sign up: a picture beside the form. */
export function AuthShell({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <PageFrame>
      <main className="shop">
        <div className="shop-wrap py-px">
          <div className="shop-card shop-auth">
            <div className={`shop-art ${accountArt.whole ? "shop-art-whole" : ""}`}>
              <Image {...accountArt.src} alt="" sizes="(max-width: 960px) 92vw, 540px" loading="eager" />
              <p>{accountArt.line}</p>
            </div>
            <div className="shop-auth-form">
              <h1>{title}</h1>
              <p className="mt-2 mb-6">{text}</p>
              {children}
            </div>
          </div>
        </div>
      </main>
    </PageFrame>
  );
}
