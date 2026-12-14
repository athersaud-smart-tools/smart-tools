import Link from "next/link";
import DaysCalculatorTool from "@/app/components/DaysCalculatorTool";
import ToolGuide from "@/app/components/ToolGuide";

export default function DaysBetweenDates() {
  return (
    <main className="page-wrap">
      <div style={{ maxWidth: 560, margin: "0 auto" }}>
        <Link href="/" className="btn-back">← Back to Tools</Link>
        <div className="tool-container">
          <DaysCalculatorTool heading="h1" />
        </div>
      </div>
      <ToolGuide guide="days-between" />
    </main>
  );
}
