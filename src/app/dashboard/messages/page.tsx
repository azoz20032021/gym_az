import type { Metadata } from "next";
import { Inbox, Mail, Phone } from "lucide-react";
import { requireAdminGym } from "@/lib/dal";
import { getI18n } from "@/lib/i18n/server";
import { prisma } from "@/lib/prisma";
import { MessageButtons } from "@/components/dashboard/admin-buttons";
import { Avatar, EmptyState, PageHeader } from "@/components/ui/primitives";
import { cn, fmt, formatDate } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.admin.messagesTitle };
}

export default async function MessagesPage() {
  const { gym } = await requireAdminGym();
  const { t, locale } = await getI18n();
  const messages = await prisma.contactMessage.findMany({
    where: { gymId: gym.id },
    orderBy: [{ isRead: "asc" }, { createdAt: "desc" }],
    take: 200,
  });
  const unread = messages.filter((m) => !m.isRead).length;

  return (
    <>
      <PageHeader
        title={t.admin.messagesTitle}
        subtitle={t.admin.messagesSubtitle}
        actions={unread > 0 ? <span className="badge bg-volt text-volt-ink">{fmt(t.admin.newCount, { n: unread })}</span> : undefined}
      />
      {messages.length === 0 ? (
        <EmptyState icon={Inbox} title={t.admin.noMessages} />
      ) : (
        <div className="space-y-4">
          {messages.map((m) => (
            <article key={m.id} className={cn("card p-5 sm:p-6", !m.isRead && "border-volt/40")}>
              <div className="flex flex-wrap items-start gap-4">
                <Avatar name={m.name} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold">{m.name}</p>
                    {!m.isRead && <span className="badge bg-volt text-volt-ink">{t.admin.unread}</span>}
                    <span className="text-xs text-faint">{formatDate(m.createdAt, locale, { dateStyle: "medium", timeStyle: "short" })}</span>
                  </div>
                  <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted" dir="ltr">
                    <span className="flex items-center gap-1.5">
                      <Mail className="size-3" /> {m.email}
                    </span>
                    {m.phone && (
                      <span className="flex items-center gap-1.5">
                        <Phone className="size-3" /> {m.phone}
                      </span>
                    )}
                  </div>
                  <p className="mt-4 font-medium">{m.subject}</p>
                  <p className="mt-1.5 text-sm leading-relaxed whitespace-pre-line text-muted">{m.message}</p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap justify-end gap-2 border-t border-line pt-4">
                <a href={`mailto:${m.email}?subject=${encodeURIComponent("Re: " + m.subject)}`} className="btn btn-primary btn-sm">
                  <Mail className="size-3.5" /> {t.admin.reply}
                </a>
                <MessageButtons id={m.id} isRead={m.isRead} />
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
