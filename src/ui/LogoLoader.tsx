import { useId } from "react";
import { i18n, type Bilingual } from "@/shared/i18n";
import { Bi } from "./Bi";
import { cn } from "./cn";

/** The filled ១ of the logo (same outline as app/icon.svg). */
const GLYPH =
  "M983 743C1028 743 1068 764 1101 791C1125 813 1138 838 1138 870C1138 905 1131 940 1120 972C1101 1023 1058 1064 990 1100C948 1123 915 1136 901 1136C887 1136 880 1128 880 1113C880 1095 885 1083 896 1083C908 1083 944 1066 990 1040C1033 1019 1061 990 1073 953C1081 926 1085 901 1085 877C1085 851 1073 830 1050 813C1029 800 1005 794 977 794C944 794 918 800 900 811C885 821 878 834 878 850C878 864 882 878 890 892C900 906 910 913 922 913C933 913 942 910 949 903C955 897 957 893 957 886C957 880 954 875 951 871C949 867 948 864 948 861C948 850 961 839 971 839C975 839 978 841 981 844C999 861 1010 877 1010 892C1010 903 1006 912 998 921C971 950 945 965 919 965C892 965 869 948 845 914C833 892 826 870 826 849C826 818 841 795 869 776C901 755 939 743 983 743Z";

/** Roughly the line a pen would follow, from the tail to the curl. It uncovers the glyph. */
const STROKE =
  "M890 1112C985 1085 1092 1005 1110 892C1122 808 1060 768 978 768C902 768 852 800 852 852C852 898 884 940 922 940C962 940 990 908 982 880L968 856";

/** The logo writing itself: shown while something is on its way. */
export const LogoLoader = ({ label = i18n.common.loading, className }: { label?: Bilingual; className?: string }) => {
  const mask = useId();
  return (
    <div role="status" className={cn("flex flex-col items-center gap-3 text-center", className)}>
      <svg viewBox="703 684 526 526" aria-hidden="true" className="size-16">
        <mask id={mask} maskUnits="userSpaceOnUse" x="703" y="684" width="526" height="526">
          <path d={STROKE} pathLength={1} fill="none" stroke="#fff" strokeWidth="112" strokeLinecap="round" className="logo-draw" />
        </mask>
        <rect x="703" y="685" width="525" height="524" rx="92" fill="#202B45" />
        <path d={GLYPH} fill="#FFFCF2" mask={`url(#${mask})`} />
        <circle cx="790" cy="1068.5" r="30" fill="#E0A526" className="logo-dot" />
      </svg>
      <span className="font-semibold text-ink">
        <Bi text={label} />
      </span>
    </div>
  );
};
