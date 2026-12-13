import type { Metadata } from "next";
import Link from "next/link";
import { i18n } from "@/shared/i18n";
import { MyData } from "@/student/MyData";
import { Shell } from "@/student/Shell";
import { Bi } from "@/ui";

export const metadata: Metadata = { title: "ទិន្នន័យរបស់ខ្ញុំ · My data · One Apply" };

const MyDataPage = () => (
  <Shell signedIn>
    <Link href="/scholarships" className="min-h-12 self-start font-semibold text-ink underline underline-offset-4">
      <Bi text={i18n.action.back} layout="inline" />
    </Link>
    <MyData />
  </Shell>
);

export default MyDataPage;
