import { listExternalScholarships, listScholarships } from "@/provider/scholarships";

export const dynamic = "force-dynamic";

export const GET = async () =>
  Response.json({ scholarships: await listScholarships(), external: await listExternalScholarships() });
