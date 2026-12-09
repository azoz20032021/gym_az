import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/brand";
import { getI18n } from "@/lib/i18n/server";

export async function Footer() {
  const { t } = await getI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-line bg-surface/40">
      <div className="container-x grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">{t.footer.desc}</p>
        </div>
        <div className="md:col-span-2">
          <h3 className="text-sm font-semibold">{t.footer.explore}</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-muted">
            <li><Link className="hover:text-volt" href="/gyms">{t.nav.gyms}</Link></li>
            <li><Link className="hover:text-volt" href="/tools">{t.nav.tools}</Link></li>
            <li><Link className="hover:text-volt" href="/about">{t.nav.about}</Link></li>
            <li><Link className="hover:text-volt" href="/contact">{t.nav.contact}</Link></li>
          </ul>
        </div>
        <div className="md:col-span-2">
          <h3 className="text-sm font-semibold">{t.footer.account}</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-muted">
            <li><Link className="hover:text-volt" href="/login">{t.common.signIn}</Link></li>
            <li><Link className="hover:text-volt" href="/register">{t.common.signUp}</Link></li>
            <li><Link className="hover:text-volt" href="/register?type=owner">{t.home.ctaOwner}</Link></li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <h3 className="text-sm font-semibold">{t.nav.contact}</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-muted">
            <li className="flex items-center gap-2"><Mail className="size-4 text-volt" /><span dir="ltr">hello@fithub.app</span></li>
            <li className="flex items-center gap-2"><Phone className="size-4 text-volt" /><span dir="ltr">+964 770 000 0000</span></li>
            <li className="flex items-center gap-2"><MapPin className="size-4 text-volt" />{t.contact.hoursValue}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-6 text-xs text-faint sm:flex-row">
          <p>© {year} FitHub. {t.footer.rights}</p>
          <p>{t.footer.madeFor}</p>
        </div>
      </div>
    </footer>
  );
}
