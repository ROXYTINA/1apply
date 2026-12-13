"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import type { SubmitResponse } from "@/shared/applicationApi";
import type { Scholarship } from "@/shared/scholarship";
import type { Consent } from "@/shared/types";
import { PageLoader } from "@/ui";
import { fetchDemoAccounts } from "./api";
import { RecordsScreen } from "./screens/RecordsScreen";
import { ResultScreen } from "./screens/ResultScreen";
import { SignInScreen } from "./screens/SignInScreen";
import { clearChosen, readChosen, readStudent, saveStudent } from "./session";
import { Shell } from "./Shell";
import { useHydrated } from "./useHydrated";
import { VerifyScreen } from "./screens/VerifyScreen";

type Step =
  "signin" | "records" | "verify" | "result";

/** The address shown for each step. Each has a page rendering this flow, so a reload lands on the app. */
const PATH: Record<Step, string> = {
  signin: "/sign-in",
  records: "/records",
  verify: "/verify",
  result: "/result",
};

type FlowState = {
  step: Step;
  scholarship: Scholarship | null;
  nationalId: string;
  villageCode: string | null;
  consent: Consent | null;
  result: SubmitResponse | null;
};

const INITIAL: FlowState = {
  step: "signin",
  scholarship: null,
  nationalId: "",
  villageCode: null,
  consent: null,
  result: null,
};

/** A scholarship allowed on the dashboard resumes the flow at verification. */
const startingState = (): FlowState => {
  const chosen = readChosen();
  const student = readStudent();
  return chosen && student ? { ...INITIAL, step: "verify", ...chosen, nationalId: student.nationalId } : INITIAL;
};

const Flow = () => {
  const router = useRouter();
  const [state, setState] = useState<FlowState>(startingState);
  const [testUser, setTestUser] = useState<string | null>();

  useEffect(clearChosen, []);

  // Keep the address in step with the screen without remounting the flow (which would lose its state).
  useEffect(() => {
    if (window.location.pathname !== PATH[state.step]) window.history.replaceState(null, "", PATH[state.step]);
  }, [state.step]);

  // Which account a demo QR scan signs in as.
  useEffect(() => {
    let cancelled = false;
    fetchDemoAccounts()
      .then((data) => {
        if (cancelled) return;
        setTestUser(data.accounts[0]?.nationalId ?? null);
      })
      .catch(() => !cancelled && setTestUser(null));
    return () => {
      cancelled = true;
    };
  }, []);

  const update = (patch: Partial<FlowState>) => setState((prev) => ({ ...prev, ...patch }));
  const goTo = (step: Step) => {
    update({ step });
    window.scrollTo({ top: 0 });
  };
  const openDashboard = (name: Parameters<typeof saveStudent>[0]["name"]) => {
    saveStudent({ nationalId: state.nationalId, name });
    router.push("/scholarships");
  };
  const onSubmitted = useCallback((result: SubmitResponse) => {
    setState((prev) => ({ ...prev, result, step: "result" }));
    window.scrollTo({ top: 0 });
  }, []);

  const { step, scholarship, consent, result } = state;


  if (step === "signin") {
    return (
      <SignInScreen
        testUser={testUser}
        onSignedIn={(nationalId) => {
          update({ nationalId });
          goTo("records");
        }}
      />
    );
  }

  return (
    <Shell signedIn>
      <div className="stagger contents">
        {step === "records" && (
          <RecordsScreen
            nationalId={state.nationalId}
            onDeny={() => router.push("/")}
            onNext={openDashboard}
          />
        )}
        {step === "verify" && scholarship && consent && (
          <VerifyScreen
            scholarship={scholarship}
            nationalId={state.nationalId}
            villageCode={state.villageCode}
            consent={consent}
            onSubmitted={onSubmitted}
            onCheckNumbers={() => goTo("signin")}
          />
        )}
        {step === "result" && result && <ResultScreen result={result} onRestart={() => router.push("/scholarships")} />}
      </div>
    </Shell>
  );
};

export const ApplyFlow = () => (useHydrated() ? <Flow /> : <PageLoader />);
