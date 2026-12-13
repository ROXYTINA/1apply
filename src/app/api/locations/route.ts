import { apiError } from "@/shared/apiErrors";
import { missingLocationFiles } from "@/shared/locations";

export const dynamic = "force-dynamic";

export const GET = async () => {
  const missing = await missingLocationFiles();
  if (missing.length > 0) {
    return apiError(503, "LOCATION_DATA_MISSING", `Missing: ${missing.join(", ")}. Download them from data.mef.gov.kh.`);
  }
  return apiError(501, "PARSER_NOT_WRITTEN", "The CSVs are present; the parser is written after inspecting their headers.");
};
