import { required } from "zod/v4-mini";

export type FieldPrimitiveType = "string" | "array" | "object";

export interface FieldSchemaProperty {
  avantos_type?: string;
  title?: string;
  type?: FieldPrimitiveType;
  format?: string;
  items?: { type: "string"; enum?: string[] };
  enum?: Array<string | Record<string, unknown> | null>;
  uniqueItems?: boolean;
}

export interface FieldScheme {
  type: "object";
  properties: Record<string, FieldSchemaProperty>;
  required?: string[];
}

export interface UISchemaElement {
  type: "Control" | "Button";
  scope: string;
  label?: string;
  options?: Record<string, unknown>;
}

export interface UISchema {
  type: "VerticalLayout";
  elements: UISchemaElement[];
}

export interface DynamicFieldConfigEntry {
  [fieldKey: string]: DynamicFieldConfigEntry;
}

export interface DynamicFieldConfig {
  [fieldKey: string]: DynamicFieldConfigEntry;
}

export interface FieldMapping {
  sourceNodeId: string;
  sourceFieldPath: string;
  transform?: "identity" | "toString" | "join" | "pick" | string;
}

export interface FormModel {
  id: string;
  name: string;
  description?: string;
  is_reusable: boolean;
  field_schema: FieldScheme;
  ui_schema: UISchema;
  dynamic_field_config?: DynamicFieldConfig;
}

export interface NodeData {
  id: string;
  component_key: string;
  component_type: "form";
  component_id: string;
  name: string;
  prerequisites: string[];
  permitted_roles: string[];
  input_mappings: Record<string, FieldMapping>;
  sla_duration?: { number: number; unit: string };
  approval_required?: boolean;
  approval_roles?: string[];
}

export interface GraphNode {
  id: string;
  type: "form";
  position: { x: number; y: number };
  data: NodeData;
}

export interface GraphEdge {
  source: string;
  target: string;
}

export interface BlueprintGraph {
  id: string;
  tenant_id: string;
  name: string;
  description?: string;
  category?: string;
  nodes: GraphNode[];
  edges: GraphEdge[];
  forms: FormModel[];
  branches: unknown[];
  triggers: unknown[];
}
