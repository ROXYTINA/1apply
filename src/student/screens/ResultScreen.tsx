import type { ReactNode } from "react";
import type { ProviderCode, SubmitResponse } from "@/shared/applicationApi";
import type { Verification } from "@/shared/gatewayContract";
import { formatDate, formatSignedBy, formatTime, i18n, type Bilingual } from "@/shared/i18n";
import { trackOf } from "@/shared/track";
import { Badge, Bi, Button, Card, cn, EligibilityRules, Icon, TrackLabel } from "@/ui";
import { PROVIDER_GRID, ProviderCard } from "../ProviderCard";
import { ScreenTitle } from "../ScreenTitle";

const DECISION_TONE = {
  ELIGIBLE: "border-l-verified",
  NOT_ELIGIBLE: "border-l-error",
  NEEDS_REVIEW: "border-l-warning",
} as const;

const SignedBy = ({ provider, verification }: { provider: ProviderCode; verification?: Verification }) =>
  verification ? (
    <p className="flex items-start gap-1.5 font-medium text-verified">
      <Icon name="check" className="mt-1 h-4 w-4 shrink-0" />
      <Bi
        text={formatSignedBy(i18n.institutionShort[provider], formatTime(verification.verifiedAt))}
        layout="inline"
        enClassName="text-verified"
      />
    </p>
  ) : null;

const Fact = ({ label, children }: { label: Bilingual; children: ReactNode }) => (
  <div className="flex justify-between gap-3 border-t border-hairline py-2 first:border-t-0">
    <dt className="text-muted">
      <Bi text={label} />
    </dt>
    <dd className="text-right font-semibold text-ink">{children}</dd>
  </div>
);

const DataCard = ({
  provider,
  verification,
  children,
}: {
  provider: ProviderCode;
  verification?: Verification;
  children: ReactNode;
}) => (
  <ProviderCard provider={provider}>
    <dl>{children}</dl>
    <SignedBy provider={provider} verification={verification} />
  </ProviderCard>
);

type ResultScreenProps = {
  result: SubmitResponse;
  onRestart: () => void;
};

export const ResultScreen = ({ result, onRestart }: ResultScreenProps) => {
  const { application, eligibility, verifications } = result;
  const { person, exam, poverty } = application.verified;
  const decision = i18n.decision[eligibility.decision];
  const track = trackOf(eligibility);
  // Either MoI has not verified the person, or its record does not match the exam record.
  const identityOk = !eligibility.flags.some((f) => f === "IDENTITY_UNVERIFIED" || f === "IDENTITY_MISMATCH");

  return (
    <>
      <div className="flex flex-col gap-2">
        <Badge status={application.status === "VERIFIED" ? "verified" : "flagged"} className="self-start" />
        <ScreenTitle
          title={i18n.result.submitted}
          actions={<Button variant="secondary" label={i18n.result.startOver} fullWidth onClick={onRestart} />}
        />
        <p className="text-muted">
          <Bi text={i18n.result.applicationId} layout="inline" />{" "}
          <code className="tabular font-semibold text-ink">{application.id.slice(0, 8).toUpperCase()}</code>
        </p>
      </div>

      <p
        className={cn(
          "flex items-center gap-2 rounded-md border-2 border-ink px-3 py-2 font-semibold",
          identityOk ? "text-verified" : "text-error",
        )}
      >
        <Icon name={identityOk ? "check" : "cross"} className="h-5 w-5 shrink-0" />
        <Bi text={identityOk ? i18n.result.identityVerified : i18n.result.identityNotVerified} />
      </p>

      <section className={cn("panel border-l-8 p-5", DECISION_TONE[eligibility.decision])}>
        {track && <TrackLabel track={track} className="mb-3" />}
        <div className="flex items-end justify-between gap-3">
          <p className="text-h2 font-bold text-ink">
            <Bi text={decision} enClassName="text-lead font-semibold" />
          </p>
          <p className="tabular text-right">
            <span className="block text-muted">
              <Bi text={i18n.result.score} layout="inline" />
            </span>
            <span className="text-h1 font-bold text-navy">{eligibility.score}</span>
            <span className="text-muted">/100</span>
          </p>
        </div>
        <h2 className="mt-4 font-semibold text-ink">
          <Bi text={i18n.result.why} />
        </h2>
        <div className="mt-1">
          <EligibilityRules rules={eligibility.rules} />
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-h3 font-semibold text-ink">
          <Bi text={i18n.result.verifiedData} />
        </h2>
        <ul className={PROVIDER_GRID}>
          {person && (
            <DataCard provider="MOI" verification={verifications.MOI}>
              <Fact label={i18n.dataField.name}>
                <Bi text={person.name} />
              </Fact>
              <Fact label={i18n.dataField.birthDate}>
                <Bi text={formatDate(person.birthDate)} />
              </Fact>
            </DataCard>
          )}
          {exam && (
            <DataCard provider="MOEYS" verification={verifications.MOEYS}>
              {exam.candidateName && (
                <Fact label={i18n.dataField.name}>
                  <Bi text={exam.candidateName} />
                </Fact>
              )}
              <Fact label={i18n.dataField.overallGrade}>{exam.bacii.overallGrade}</Fact>
              <Fact label={i18n.dataField.examYear}>{exam.examYear}</Fact>
              {exam.bacii.subjects.map((s) => (
                <Fact key={s.code} label={i18n.subject[s.code]}>
                  {s.grade}
                </Fact>
              ))}
            </DataCard>
          )}
          <DataCard provider="IDPOOR" verification={verifications.IDPOOR}>
            <Fact label={i18n.dataField.level}>
              <Bi text={i18n.povertyLevel[poverty?.poverty.level ?? "NONE"]} />
            </Fact>
            {poverty?.poverty.validUntil && (
              <Fact label={i18n.dataField.validUntil}>
                <Bi text={formatDate(poverty.poverty.validUntil)} />
              </Fact>
            )}
          </DataCard>
        </ul>
        {application.homeVillageCode && (
          <Card title={i18n.field.village}>
            <code className="tabular">{application.homeVillageCode}</code>
          </Card>
        )}
      </section>

    </>
  );
};
