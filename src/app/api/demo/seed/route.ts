import { internalOrigin } from "@/shared/internalOrigin";
import { listSeedStudents } from "@/demo/accounts";
import { seedDemoApplications } from "@/demo/seed";
import { listScholarships } from "@/provider/scholarships";

export const dynamic = "force-dynamic";

export const POST = async (request: Request) => {
  const scholarships = await listScholarships();
  const students = await listSeedStudents();
  const submitted = await seedDemoApplications(internalOrigin(request), scholarships, students);
  return Response.json({ submitted });
};
