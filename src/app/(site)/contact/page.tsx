import type { Metadata } from "next";
import { Clock, Mail, Phone } from "lucide-react";
import { getI18n } from "@/lib/i18n/server";
import { getCurrentUser } from "@/lib/dal";
import { prisma } from "@/lib/prisma";
import { ContactForm } from "@/components/forms/contact-form";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.contact.title, description: t.contact.subtitle };
}

export default async function ContactPage() {
  const [{ t }, user, gyms] = await Promise.all([
    getI18n(),
    getCurrentUser(),
    prisma.gym.findMany({ where: { isActive: true }, select: { id: true, name: true, city: true }, orderBy: { name: "asc" } }),
  ]);

  const info = [
    { icon: Mail, label: t.contact.emailUs, value: "hello@fithub.app", href: "mailto:hello@fithub.app" },
    { icon: Phone, label: t.contact.callUs, value: "+964 770 000 0000", href: "tel:+9647700000000" },
    { icon: Clock, label: t.contact.hours, value: t.contact.hoursValue },
  ];

  return (
    <div className="container-x py-14">
      <div className="max-w-2xl">
        <h1 className="h-display text-5xl sm:text-6xl">{t.contact.title}</h1>
        <p className="mt-4 text-lg text-muted">{t.contact.subtitle}</p>
      </div>
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        <div className="card p-6 sm:p-8 lg:col-span-2">
          <ContactForm gyms={gyms} defaults={user ? { name: user.name, email: user.email, phone: user.phone ?? undefined } : undefined} />
        </div>
        <aside className="card h-fit p-6 sm:p-8">
          <h2 className="font-semibold">{t.contact.infoTitle}</h2>
          <ul className="mt-6 space-y-5">
            {info.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-start gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-surface-2 text-volt">
                  <Icon className="size-5" />
                </span>
                <div>
                  <p className="text-xs text-muted">{label}</p>
                  {href ? (
                    <a href={href} dir="ltr" className="font-medium hover:text-volt">
                      {value}
                    </a>
                  ) : (
                    <p className="font-medium">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
