export type PropertyValue = string | number | boolean;

export interface ProperyItem {
  key: string;
  value: PropertyValue;
}

export interface ClientOrgProperties {
  organisationId: string;
  properties: ProperyItem[];
}

export interface ActionProperties {
  blueprintId: string;
  properties: ProperyItem[];
}
