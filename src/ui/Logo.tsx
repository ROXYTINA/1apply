import Image from "next/image";
import { cn } from "./cn";

/** The One Apply lockup: the Khmer numeral ១ (one) in a square, followed by "Apply". */
export const Logo = ({ className }: { className?: string }) => (
  <Image src="/logo.png" alt="One Apply" width={640} height={223} priority unoptimized className={cn("h-10 w-auto", className)} />
);
