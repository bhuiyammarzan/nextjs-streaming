import getTools from "@/lib/getTools";
import IconCard from "./icon-card";
import { Suspense, use } from "react";
import CardSkeleton from "./card-skeleton";

const ToolsCard = ({ toolPromise }: { toolPromise: Promise<string> }) => {
  const tool = use(toolPromise);
  return <IconCard tool={tool} />;
};

export default async function ToolsCards() {
  const toolsPromise = await getTools();

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 grid-rows-2 gap-6 py-6">
        {toolsPromise.map((toolPromise, index) => (
          <Suspense key={index} fallback={<CardSkeleton />}>
            <ToolsCard toolPromise={toolPromise} />
          </Suspense>
        ))}
      </div>
    </div>
  );
}
