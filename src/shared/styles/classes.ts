import sheet9 from "@/app/layouts/AccessibilityLayout.module.css";
import sheet8 from "@/app/layouts/DesktopWorkspace.module.css";
import sheet6 from "@/app/layouts/ResponsiveLayout.module.css";
import sheet4 from "@/app/layouts/UserFooter.module.css";
import sheet2 from "@/app/layouts/UserHeader.module.css";
import sheet0 from "@/features/case-management/styles/AdminWorkspace.module.css";
import sheet7 from "@/features/reporting/pages/ChatPage.module.css";
import sheet3 from "@/features/reporting/pages/HomePage.module.css";
import sheet5 from "@/features/reporting/styles/Reporting.module.css";
import sheet10 from "@/shared/styles/Motion.module.css";
import sheet1 from "@/shared/styles/Primitives.module.css";
const sheets: Record<string, string>[] = [
  sheet0,
  sheet1,
  sheet2,
  sheet3,
  sheet4,
  sheet5,
  sheet6,
  sheet7,
  sheet8,
  sheet9,
  sheet10,
];
/** Retain semantic classes for stable browser tests; styles use module-scoped names. */
export function classes(value: string | undefined): string | undefined {
  if (!value) return value;
  const names = value.split(/\s+/).filter(Boolean);
  return [
    ...new Set(
      names.flatMap((name) => [
        name,
        ...sheets.map((sheet) => sheet[name]).filter(Boolean),
      ]),
    ),
  ].join(" ");
}
