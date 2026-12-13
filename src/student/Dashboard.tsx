"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { i18n } from "@/shared/i18n";
import type { Scholarship } from "@/shared/scholarship";
import { Bi, PageLoader } from "@/ui";
import { ConsentDialog } from "./ConsentDialog";
import { rememberStudentId } from "./myDataStorage";
import { ScholarshipScreen } from "./screens/ScholarshipScreen";
import { readStudent, saveChosen } from "./session";
import { Shell } from "./Shell";
import { useHydrated } from "./useHydrated";

const Welcome = () => {
  const router = useRouter();
  const student = readStudent();
  const [asking, setAsking] = useState<Scholarship | null>(null);

  return (
    <>
      <div className="panel flex flex-col gap-4 bg-lime p-6 lg:flex-row lg:items-center lg:justify-between lg:p-8">
        <div className="flex flex-col gap-2">
        <h1 className="text-h1 font-bold text-ink lg:text-4xl lg:leading-tight">
          <Bi
            text={
              student?.name
                ? { km: `${i18n.dashboard.welcome.km} ${student.name.km}`, en: `${i18n.dashboard.welcome.en}, ${student.name.en}` }
                : i18n.dashboard.welcome
            }
          />
        </h1>
        <p className="text-lead text-ink">
          <Bi text={i18n.dashboard.body} />
        </p>
        </div>
        {student && (
          <Link
            href="/apply/my-data"
            // So My data opens already filled in, even before the first application.
            onClick={() => rememberStudentId(student.nationalId)}
            className="flex min-h-12 shrink-0 flex-col items-center justify-center rounded-md border-2 border-ink bg-sky px-5 py-2 text-lead font-semibold text-ink shadow-brut lg:w-64"
          >
            <Bi text={i18n.welcome.myData} />
          </Link>
        )}
      </div>
      <ScholarshipScreen
        onApply={(scholarship) => {
          // Signed out (the page was opened directly): start at sign-in.
          if (student) setAsking(scholarship);
          else router.push("/sign-in");
        }}
      />
      {student && asking && (
        <ConsentDialog
          scholarship={asking}
          nationalId={student.nationalId}
          onCancel={() => setAsking(null)}
          onAllowed={(consent) => {
            rememberStudentId(student.nationalId);
            saveChosen({ scholarship: asking, consent });
            router.push("/verify");
          }}
        />
      )}
    </>
  );
};

/** The student's home once signed in: who they are and what they can apply for. */
export const Dashboard = () => (
  <Shell signedIn>{useHydrated() ? <Welcome /> : <PageLoader />}</Shell>
);
