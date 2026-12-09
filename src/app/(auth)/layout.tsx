import Image from "next/image";
import { redirect } from "next/navigation";
import { Logo } from "@/components/brand";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { getCurrentUser } from "@/lib/dal";
import { getI18n } from "@/lib/i18n/server";
import { IMAGES } from "@/lib/images";

export default async function AuthLayout({ children }: { children: React.ReactNode }) {
  const [user, { t }] = await Promise.all([getCurrentUser(), getI18n()]);
  if (user) redirect("/dashboard");

  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <div className="flex flex-col px-4 py-6 sm:px-10">
        <div className="flex items-center justify-between">
          <Logo />
          <LocaleSwitcher />
        </div>
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">{children}</div>
      </div>
      <div className="relative hidden overflow-hidden border-s border-line lg:block">
        <Image src={IMAGES.auth} alt="" fill priority sizes="50vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-12">
          <p className="h-display text-5xl text-ink">{t.auth.sideTitle}</p>
          <p className="mt-4 max-w-md text-lg text-ink/75">{t.auth.sideText}</p>
        </div>
      </div>
    </div>
  );
}
