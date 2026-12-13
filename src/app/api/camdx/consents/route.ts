/**
 * Consent registry API. In the real system the student would sign in with CamDigiKey first;
 * this demo has no login, so it trusts the ID number it is given.
 */
import { consentsForStudent, grantConsent, isActive, usesOfConsent } from "@/camdx/consents";
import { ConsentRequest } from "@/shared/consentApi";
import { NationalId } from "@/shared/schemas";

export const dynamic = "force-dynamic";

const badRequest = () =>
  Response.json({ error: { code: "BAD_REQUEST", message: "Invalid consent request." } }, { status: 400 });

export const POST = async (request: Request) => {
  const parsed = ConsentRequest.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return badRequest();
  return Response.json({ consent: grantConsent(parsed.data) }, { status: 201 });
};

export const GET = (request: Request) => {
  const studentId = NationalId.safeParse(new URL(request.url).searchParams.get("studentId"));
  if (!studentId.success) return badRequest();
  const consents = consentsForStudent(studentId.data).map((consent) => ({
    consent,
    active: isActive(consent),
    uses: usesOfConsent(consent.id),
  }));
  return Response.json({ consents });
};
