import { AccountLink } from "@/components/account/account-link";
import { SiteMenu } from "./site-menu";

export const SiteHeader = () => <SiteMenu account={<AccountLink className="py-2 hover:text-lotus" />} />;
