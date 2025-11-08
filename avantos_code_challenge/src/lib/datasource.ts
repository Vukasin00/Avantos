import type { ProperyItem } from "@/types/properties";
import type { FieldSchemaProperty } from "@/types/graph";

export function propertyToFieldSchema(
  property: ProperyItem
): FieldSchemaProperty {
  return {
    title: property.key,
    type: "string",
    avantos_type: "short-text",
  };
}
