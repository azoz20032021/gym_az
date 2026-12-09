import Link from "next/link";
import { Logo } from "@/components/brand";
import { getI18n } from "@/lib/i18n/server";

export default async function NotFound() {
  const { t } = await getI18n();
  return (
    <div className="grain flex min-h-dvh flex-col items-center justify-center px-4 text-center">
      <Logo />
      <p className="h-display mt-10 text-[8rem] leading-none text-volt sm:text-[11rem]">404</p>
      <h1 className="mt-2 text-2xl font-bold">{t.errors.notFoundTitle}</h1>
      <p className="mt-2 max-w-md text-muted">{t.errors.notFoundText}</p>
      <Link href="/" className="btn btn-primary mt-8">
        {t.errors.goHome}
      </Link>
    </div>
  );
}
