"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Check, Eye, EyeOff, MailOpen, Trash2, UserMinus, X } from "lucide-react";
import {
  approveSubscriptionAction,
  assignTrainerAction,
  cancelSubscriptionAction,
  deleteMessageAction,
  deletePlanAction,
  markMessageReadAction,
  rejectSubscriptionAction,
  removeMemberAction,
  removeTrainerAction,
  togglePlanAction,
} from "@/actions/admin";
import { ActionButton } from "@/components/ui/client";
import { useI18n } from "@/lib/i18n/client";

export function SubscriptionButtons({ id, status }: { id: string; status: "PENDING" | "ACTIVE" | "EXPIRED" | "CANCELLED" }) {
  const { t } = useI18n();
  if (status === "PENDING") {
    return (
      <div className="flex justify-end gap-2">
        <ActionButton action={() => approveSubscriptionAction(id)} className="btn-primary">
          <Check className="size-3.5" /> {t.admin.approve}
        </ActionButton>
        <ActionButton action={() => rejectSubscriptionAction(id)} className="btn-danger">
          <X className="size-3.5" /> {t.admin.reject}
        </ActionButton>
      </div>
    );
  }
  if (status === "ACTIVE") {
    return (
      <div className="flex justify-end">
        <ActionButton action={() => cancelSubscriptionAction(id)} confirmText={t.common.confirmDelete} className="btn-danger">
          {t.admin.cancelSub}
        </ActionButton>
      </div>
    );
  }
  return null;
}

export function AssignTrainerSelect({
  memberId,
  trainerId,
  trainers,
}: {
  memberId: string;
  trainerId: string | null;
  trainers: { id: string; name: string }[];
}) {
  const { t } = useI18n();
  const [pending, start] = useTransition();
  return (
    <select
      className="input h-9 min-w-40 text-xs"
      defaultValue={trainerId ?? ""}
      disabled={pending}
      aria-label={t.admin.assignTrainer}
      onChange={(e) => {
        const v = e.target.value;
        start(() => assignTrainerAction(memberId, v));
      }}
    >
      <option value="">{t.admin.unassigned}</option>
      {trainers.map((tr) => (
        <option key={tr.id} value={tr.id}>
          {tr.name}
        </option>
      ))}
    </select>
  );
}

export function RemoveMemberButton({ id }: { id: string }) {
  const { t } = useI18n();
  return (
    <ActionButton action={() => removeMemberAction(id)} confirmText={t.admin.removeMemberConfirm} className="btn-ghost text-danger" title={t.admin.removeMember}>
      <UserMinus className="size-4" />
    </ActionButton>
  );
}

export function RemoveTrainerButton({ id }: { id: string }) {
  const { t } = useI18n();
  return (
    <ActionButton action={() => removeTrainerAction(id)} confirmText={t.admin.removeTrainerConfirm} className="btn-danger">
      <UserMinus className="size-3.5" /> {t.admin.removeTrainer}
    </ActionButton>
  );
}

export function PlanButtons({ id, isActive }: { id: string; isActive: boolean }) {
  const { t } = useI18n();
  const router = useRouter();
  const [note, setNote] = useState(false);
  return (
    <div className="flex flex-col items-end gap-2">
      <div className="flex gap-2">
        <ActionButton action={() => togglePlanAction(id)} className="btn-secondary" title={isActive ? t.admin.deactivate : t.admin.activate}>
          {isActive ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
          {isActive ? t.admin.deactivate : t.admin.activate}
        </ActionButton>
        <ActionButton
          action={() => deletePlanAction(id)}
          confirmText={t.common.confirmDelete}
          className="btn-danger px-2.5"
          title={t.common.delete}
          onDone={(r) => {
            if ((r as { hidden?: boolean })?.hidden) setNote(true);
            router.refresh();
          }}
        >
          <Trash2 className="size-3.5" />
        </ActionButton>
      </div>
      {note && <p className="text-xs text-warn">{t.admin.planDeleteBlocked}</p>}
    </div>
  );
}

export function MessageButtons({ id, isRead }: { id: string; isRead: boolean }) {
  const { t } = useI18n();
  return (
    <div className="flex gap-2">
      {!isRead && (
        <ActionButton action={() => markMessageReadAction(id)} className="btn-secondary">
          <MailOpen className="size-3.5" /> {t.admin.markRead}
        </ActionButton>
      )}
      <ActionButton action={() => deleteMessageAction(id)} confirmText={t.common.confirmDelete} className="btn-danger px-2.5" title={t.common.delete}>
        <Trash2 className="size-3.5" />
      </ActionButton>
    </div>
  );
}
