import { AccountsNotBuiltError, loadDemoAccounts } from "@/demo/accounts";

export const dynamic = "force-dynamic";

export const GET = async () => {
  try {
    return Response.json(await loadDemoAccounts());
  } catch (error) {
    const notBuilt = error instanceof AccountsNotBuiltError;
    return Response.json(
      { error: { code: notBuilt ? "ACCOUNTS_NOT_BUILT" : "ACCOUNTS_UNAVAILABLE", message: notBuilt ? error.message : "Could not read the demo accounts." } },
      { status: 503 },
    );
  }
};
