import HomeClient from "@/components/HomeClient";
import { fetchBlueprintGraph } from "@/services/blueprint";

export default async function Page() {
  const graph = await fetchBlueprintGraph();
  return <HomeClient graph={graph} />;
}
