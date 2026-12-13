import { redirect } from "next/navigation";

/** The old address, kept so earlier links still work. */
const ApplyPage = () => redirect("/sign-in");

export default ApplyPage;
