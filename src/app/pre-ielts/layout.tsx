import { ChineseHelp } from "@/components/ChineseHelp";

/** Every Pre-IELTS page can show Chinese for its headings, instructions and explanations, behind a 中 button. */
export default function PreIeltsLayout({ children }: LayoutProps<"/pre-ielts">) {
  return <ChineseHelp>{children}</ChineseHelp>;
}
