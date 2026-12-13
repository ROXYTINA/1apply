"use client";

import { useEffect, useRef, useState } from "react";
import { formatDays, i18n } from "@/shared/i18n";
import type { Scholarship } from "@/shared/scholarship";
import type { Consent } from "@/shared/types";
import { Bi, Button, ErrorState } from "@/ui";
import { grantConsent } from "./api";
import { CONSENT_DAYS_SHOWN } from "./consentPolicy";
import { PROVIDER_ORDER, PROVIDER_TITLE } from "./ProviderCard";
import { REQUESTED_SERVICES } from "./services";

type ConsentDialogProps = {
  scholarship: Scholarship;
  nationalId: string;
  onAllowed: (consent: Consent) => void;
  onCancel: () => void;
};

/** The permission question, asked as the student applies: who will get which data, from whom and for how long. */
export const ConsentDialog = ({ scholarship, nationalId, onAllowed, onCancel }: ConsentDialogProps) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal();
  }, []);

  const allow = async () => {
    setSaving(true);
    setFailed(false);
    try {
      onAllowed(
        await grantConsent({
          studentNationalId: nationalId,
          requester: scholarship.client,
          services: REQUESTED_SERVICES.map((s) => s.serviceId),
          purpose: scholarship.purpose,
        }),
      );
    } catch {
      setFailed(true);
      setSaving(false);
    }
  };

  return (
    <dialog ref={dialog} onClose={onCancel} className="panel m-auto w-[min(32rem,92vw)] p-6 backdrop:bg-ink/50">
      <div className="flex flex-col gap-4">
        <h2 className="text-h3 font-bold text-ink">
          <Bi text={i18n.consentScreen.title} />
        </h2>
        <p className="text-muted">
          <Bi text={scholarship.funder} layout="inline" /> · <Bi text={scholarship.purpose} layout="inline" /> ·{" "}
          <Bi text={formatDays(CONSENT_DAYS_SHOWN)} layout="inline" />
        </p>
        <ul>
          {PROVIDER_ORDER.map((provider) => (
            <li key={provider} className="border-t border-hairline py-2">
              <p className="font-semibold text-ink">
                <Bi text={PROVIDER_TITLE[provider]} />
              </p>
              <p className="text-muted">
                <Bi text={i18n.institution[provider]} />
              </p>
            </li>
          ))}
        </ul>
        <p className="text-caption text-muted">
          <Bi text={i18n.consentScreen.revokeNote} />
        </p>
        {failed && <ErrorState title={i18n.consentScreen.saveError} />}
        <Button label={i18n.action.allow} fullWidth loading={saving} onClick={allow} />
        <Button variant="ghost" label={i18n.action.deny} fullWidth disabled={saving} onClick={onCancel} />
      </div>
    </dialog>
  );
};
