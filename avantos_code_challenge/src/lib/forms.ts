import type { BlueprintGraph, FormModel, UISchemaElement } from "@/types/graph";

export function getFormModelByComponentId(
  graph: BlueprintGraph,
  componentId: string
): FormModel | undefined {
  return graph.forms.find((form) => form.id === componentId);
}

export function getOrderedFields(
  form: FormModel
): Array<{ key: string; ui: UISchemaElement | null }> {
  const fieldKeys = Object.keys(form.field_schema.properties);

  if (!form.ui_schema?.elements?.length) {
    return fieldKeys.map((k) => ({ key: k, ui: null }));
  }

  const orderFromUI = form.ui_schema.elements
    .map((el) => {
      const match = el.scope.match(/^#\/properties\/(.+)$/);
      const key = match?.[1];
      if (!key) return null;
      return { key, ui: el };
    })
    .filter(Boolean) as Array<{ key: string; ui: UISchemaElement }>;

  const inUI = new Set(orderFromUI.map((f) => f.key));
  const rest = fieldKeys
    .filter((k) => !inUI.has(k))
    .map((k) => ({ key: k, ui: null }));

  return [...orderFromUI, ...rest];
}
