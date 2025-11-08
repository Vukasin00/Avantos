import type { FieldSchemaProperty } from "./graph";

export type DataSourceKind = "form" | "action" | "client";

export interface SourceField {
  key: string;
  schema: FieldSchemaProperty;
}

export interface SourceOption {
  kind: DataSourceKind;
  id: string;
  label: string;
  fields: SourceField[];
}
