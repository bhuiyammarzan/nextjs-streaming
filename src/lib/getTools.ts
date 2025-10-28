const TOOLS = [
  "JavaScript",
  "React",
  "Vue",
  "Svelte",
  "Preact",
  "Angular",
  "Astro",
  "Flutter",
  "Solid",
];

const DELAY = 3000;

async function generateToolsDelay(tool: string, delay: number) {
  await new Promise((resolve) => setTimeout(resolve, Math.random() * delay));

  return tool;
}

const getTools = async () => {
  "use server";

  return TOOLS.map((tool) => generateToolsDelay(tool, DELAY));
};

export default getTools;
