import type { FieldSchemaProperty } from "@/types/graph";

export function areFieldsCompatible(
  dst: FieldSchemaProperty,
  src: FieldSchemaProperty
): boolean {
  if (dst.type === src.type) {
    return true;
  }
  if (
    dst.type === "string" &&
    src.type === "array" &&
    src.items?.type === "string"
  ) {
    return true;
  }

  return false;
}
