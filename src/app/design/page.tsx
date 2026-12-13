import type { Metadata } from "next";
import type { ReactNode } from "react";
import { i18n, type Bilingual } from "@/shared/i18n";
import { colors, contrastRatio, radius, spacing, typeScale, type ColorToken } from "@/ui/tokens";
import {
  Badge,
  Bi,
  Button,
  Card,
  ConsentItem,
  DataSourceLabel,
  EmptyState,
  ErrorState,
  Input,
  Select,
  Stepper,
  type BadgeStatus,
} from "@/ui";

export const metadata: Metadata = { title: "Design system · One Apply" };

const Section = ({ title, children }: { title: Bilingual; children: ReactNode }) => (
  <section className="grid gap-6 border-t border-hairline py-10 ">
    <div className="flex min-w-0 flex-col gap-6">
      <h2 className="text-h2 font-semibold">
        <Bi text={title} />
      </h2>
      {children}
    </div>
  </section>
);

const SWATCHES: ColorToken[] = [
  "navy",
  "action",
  "actionStrong",
  "verified",
  "warning",
  "error",
  "simulated",
  "muted",
  "subtle",
  "border",
  "hairline",
  "surfaceAlt",
];

const Swatch = ({ token }: { token: ColorToken }) => {
  const hex = colors[token];
  const ratio = contrastRatio(hex, colors.surface);
  return (
    <li className="flex items-center gap-3">
      <span className="h-12 w-12 shrink-0 rounded-md border border-hairline" style={{ background: hex }} />
      <span className="flex flex-col">
        <span className="font-semibold">{token}</span>
        <span className="tabular text-caption text-muted">
          {hex} · {ratio.toFixed(2)}:1 on white
        </span>
      </span>
    </li>
  );
};

const KHMER_SAMPLE = "ដាក់ពាក្យសុំអាហារូបករណ៍តែម្ដង";
const LATIN_SAMPLE = "Apply for a scholarship once";

const STEPS = [
  i18n.step.signIn,
  i18n.step.scholarship,
  i18n.step.village,
  i18n.step.consent,
  i18n.step.verify,
  i18n.step.done,
];

const BADGES: BadgeStatus[] = ["verified", "failed", "pending", "simulated", "real"];

const POVERTY_OPTIONS = (["NONE", "LEVEL_1", "LEVEL_2"] as const).map((level) => ({
  value: level,
  label: i18n.povertyLevel[level],
  code: level,
}));

const DesignPage = () => (
  <main className="mx-auto max-w-5xl px-4 pb-24 md:px-8">
    <header className="flex flex-col gap-3 py-12">
      <p className="font-semibold text-action-strong">
        <Bi text={i18n.app.name} layout="inline" />
      </p>
      <h1 className="text-h1 font-bold">
        <Bi text={{ km: "ប្រព័ន្ធរចនា", en: "Design system" }} enClassName="text-h3 text-muted" />
      </h1>
      <p className="max-w-2xl text-muted">
        <Bi
          text={{
            km: "ពណ៌ អក្សរ និងសមាសភាគដែលប្រើក្នុងកម្មវិធីសិស្ស និងផ្ទាំងគ្រប់គ្រងអាហារូបករណ៍។",
            en: "Colours, type and components used in the student app and the scholarship portal.",
          }}
        />
      </p>
      <p className="max-w-2xl text-muted">
        <Bi
          text={{
            km: "ឈ្មោះ និងលេខនៅលើទំព័រនេះជាទិន្នន័យប្រឌិត។",
            en: "Names and numbers on this page are fictional sample data.",
          }}
        />
      </p>
    </header>

    <Section title={{ km: "ពណ៌", en: "Colour" }}>
      <p className="text-muted">
        <Bi
          text={{
            km: "គូអក្សរ និងផ្ទៃខាងក្រោយទាំងអស់ឆ្លងកាត់ WCAG AA (៤.៥:១)។",
            en: "Every text and background pair used passes WCAG AA (4.5:1). Checked in src/ui/tokens.test.ts.",
          }}
        />
      </p>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SWATCHES.map((t) => (
          <Swatch key={t} token={t} />
        ))}
      </ul>
    </Section>

    <Section title={{ km: "អក្សរ", en: "Typography" }}>
      <p className="text-muted">
        <Bi
          text={{
            km: "Noto Sans Khmer សម្រាប់ខ្មែរ និង Lexend សម្រាប់ឡាតាំង។ អក្សរខ្មែរមិនតូចជាង ១៦ ភីកសែលទេ។",
            en: "Noto Sans Khmer for Khmer and Lexend for Latin. Khmer is never smaller than 16 px.",
          }}
        />
      </p>
      <ul className="flex flex-col divide-y divide-hairline">
        {Object.entries(typeScale).map(([name, t]) => (
          <li key={name} className="grid gap-1 py-3 sm:grid-cols-[140px_1fr]">
            <span className="tabular text-caption text-muted">
              {name} · {t.size}/{t.lineHeight}
            </span>
            <span style={{ fontSize: t.size, lineHeight: t.lineHeight }}>
              {name === "caption" ? LATIN_SAMPLE : `${KHMER_SAMPLE} · ${LATIN_SAMPLE}`}
            </span>
          </li>
        ))}
      </ul>
    </Section>

    <Section title={{ km: "គម្លាត និងជ្រុង", en: "Spacing and radius" }}>
      <div className="flex flex-wrap items-end gap-4">
        {Object.entries(spacing).map(([k, v]) => (
          <div key={k} className="flex flex-col items-start gap-1">
            <span className="block bg-action" style={{ width: v, height: v }} />
            <span className="tabular text-caption text-muted">{v}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-4">
        {Object.entries(radius).map(([k, v]) => (
          <div key={k} className="flex flex-col items-start gap-1">
            <span className="block h-12 w-12 border-2 border-navy" style={{ borderRadius: v }} />
            <span className="tabular text-caption text-muted">
              {k} · {v}
            </span>
          </div>
        ))}
      </div>
    </Section>

    <Section title={{ km: "ប៊ូតុង", en: "Button" }}>
      <div className="flex flex-wrap gap-3">
        <Button label={i18n.action.allow} />
        <Button label={i18n.action.back} variant="secondary" />
        <Button label={i18n.action.deny} variant="danger" />
        <Button label={i18n.action.retry} variant="ghost" />
        <Button label={i18n.action.submit} loading />
        <Button label={i18n.action.next} disabled />
      </div>
      <div className="max-w-[390px]">
        <Button label={i18n.action.next} fullWidth />
      </div>
    </Section>

    <Section title={{ km: "ប្រអប់បញ្ចូល និងជម្រើស", en: "Input and select" }}>
      <div className="grid max-w-[390px] gap-5">
        <Input
          id="demo-national-id"
          label={i18n.field.nationalId}
          inputMode="numeric"
          defaultValue="900000001"
          hint={{ km: "លេខ ៩ ខ្ទង់", en: "9 digits" }}
        />
        <Input
          id="demo-national-id-error"
          label={i18n.field.nationalId}
          inputMode="numeric"
          defaultValue="90000"
          error={i18n.validation.nationalIdFormat}
        />
        <Input id="demo-exam-no" label={i18n.field.examNo} defaultValue="DEMO260001" />
        <Select id="demo-idpoor" label={i18n.field.idpoorLevel} options={POVERTY_OPTIONS} />
      </div>
    </Section>

    <Section title={{ km: "ស្លាក និងប្រភពទិន្នន័យ", en: "Badge and data source" }}>
      <div className="flex flex-wrap gap-2">
        {BADGES.map((b) => (
          <Badge key={b} status={b} />
        ))}
      </div>
      <div className="flex flex-col gap-2">
        <DataSourceLabel origin="REAL_PUBLIC" />
        <DataSourceLabel origin="ORGANIZER_SYNTHETIC" />
        <DataSourceLabel origin="PARTICIPANT_FICTIONAL" />
      </div>
    </Section>

    <Section title={{ km: "ជំហាន", en: "Stepper" }}>
      <div className="grid max-w-[390px] gap-6">
        <Stepper steps={STEPS} current={0} />
        <Stepper steps={STEPS} current={3} />
      </div>
    </Section>

    <Section title={{ km: "កាត", en: "Card" }}>
      <div className="grid gap-4 md:grid-cols-2">
        <Card title={i18n.data.baciiResult} origin="PARTICIPANT_FICTIONAL" aside={<Badge status="verified" />}>
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
            <dt className="text-muted">
              <Bi text={{ km: "ឈ្មោះ", en: "Name" }} layout="inline" />
            </dt>
            <dd className="font-medium">សុខ ដារា · SOK DARA</dd>
            <dt className="text-muted">
              <Bi text={{ km: "និទ្ទេស", en: "Overall grade" }} layout="inline" />
            </dt>
            <dd className="tabular font-semibold">B</dd>
          </dl>
          <DataSourceLabel origin="PARTICIPANT_FICTIONAL" className="mt-3" />
        </Card>
        <Card title={{ km: "ទីលំនៅ", en: "Home village" }} origin="REAL_PUBLIC">
          <p className="text-muted">
            <Bi
              text={{
                km: "ឈ្មោះ និងលេខកូដភូមិផ្លូវការ មកពីបញ្ជីឆ្នាំ ២០២៣ របស់ក្រសួងផែនការ។",
                en: "Official village name and code from the Ministry of Planning 2023 list.",
              }}
            />
          </p>
          <DataSourceLabel origin="REAL_PUBLIC" className="mt-3" />
        </Card>
      </div>
    </Section>

    <Section title={{ km: "ធាតុការយល់ព្រម", en: "Consent item" }}>
      <ul className="flex max-w-[390px] flex-col gap-3">
        <ConsentItem
          data={i18n.data.baciiResult}
          source={i18n.institution.MOEYS}
          origin="PARTICIPANT_FICTIONAL"
          fields={[
            { km: "និទ្ទេសរួម", en: "Overall grade" },
            { km: "និទ្ទេសតាមមុខវិជ្ជា", en: "Subject grades" },
          ]}
        />
        <ConsentItem
          data={i18n.data.nameAndBirthDate}
          source={i18n.institution.MOI}
          origin="PARTICIPANT_FICTIONAL"
          fields={[
            { km: "ឈ្មោះ", en: "Name" },
            { km: "ថ្ងៃកំណើត", en: "Date of birth" },
          ]}
        />
        <ConsentItem
          data={i18n.data.povertyStatus}
          source={i18n.institution.IDPOOR}
          origin="PARTICIPANT_FICTIONAL"
          fields={[
            { km: "កម្រិត", en: "Level" },
            { km: "សុពលភាព", en: "Valid until" },
          ]}
        />
      </ul>
    </Section>

    <Section title={{ km: "ស្ថានភាពទទេ និងកំហុស", en: "Empty and error states" }}>
      <div className="grid gap-4 md:grid-cols-2">
        <EmptyState title={i18n.empty.noApplications} body={i18n.empty.noApplicationsBody} />
        <ErrorState
          code="503"
          title={i18n.error.providerDown}
          body={i18n.error.providerDownBody}
          action={<Button label={i18n.action.retry} variant="danger" />}
        />
        <ErrorState code="403" title={i18n.error.consentDenied} body={i18n.error.consentDeniedBody} />
      </div>
    </Section>
  </main>
);

export default DesignPage;
