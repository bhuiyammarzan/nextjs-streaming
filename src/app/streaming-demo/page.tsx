import ToolsCards from "@/components/tools-cards";

export const dynamic = "force-dynamic";

export default async function StreamingDemoPage() {
  return (
    <div className="w-full min-h-screen flex items-center justify-center">
      <ToolsCards />
    </div>
  );
}
