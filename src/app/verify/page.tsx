import type { Metadata } from "next";
import { ApplyFlow } from "@/student/ApplyFlow";

export const metadata: Metadata = { title: "ដាក់ពាក្យ · Apply · One Apply" };

const StepPage = () => <ApplyFlow />;

export default StepPage;
