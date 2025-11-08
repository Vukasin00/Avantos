import type { BlueprintGraph, GraphNode } from "@/types/graph";
import type { SourceOption } from "@/types/datasource";
import { getFormModelByComponentId } from "@/lib/forms";
import { getUpstreamNodes } from "@/lib/upstream";
import {
  getClientOrgProperties,
  getActionProperties,
} from "@/services/properties";
import { propertyToFieldSchema } from "@/lib/datasource";

export async function buildAvailableDataSources(
  graph: BlueprintGraph,
  targetNodeId: string
): Promise<SourceOption[]> {
  const list: SourceOption[] = [];

  const upstream: GraphNode[] = getUpstreamNodes(graph, targetNodeId);
  for (const node of upstream) {
    const form = getFormModelByComponentId(graph, node.data.component_id);
    if (!form) continue;
    const fields = Object.entries(form.field_schema.properties).map(
      ([key, schema]) => ({
        key,
        schema,
      })
    );
    list.push({
      kind: "form",
      id: node.id,
      label: node.data.name || node.id,
      fields,
    });
  }

  const action = await getActionProperties(graph.id);
  list.push({
    kind: "action",
    id: "global:action",
    label: "Action Properties",
    fields: action.properties.map((p) => ({
      key: p.key,
      schema: propertyToFieldSchema(p),
    })),
  });

  const client = await getClientOrgProperties();
  list.push({
    kind: "client",
    id: "global:client",
    label: "Client Organisation Properties",
    fields: client.properties.map((p) => ({
      key: p.key,
      schema: propertyToFieldSchema(p),
    })),
  });

  return list;
}
