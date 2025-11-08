import { ENV } from "@/lib/env";

import type {
  ClientOrgProperties,
  ActionProperties,
  ProperyItem,
} from "@/types/properties";

const _client: ClientOrgProperties = {
  organisationId: ENV.ORG,
  properties: [
    { key: "region", value: "us-west-2" },
    { key: "tier", value: "premium" },
  ],
};

export async function getClientOrgProperties(): Promise<ClientOrgProperties> {
  return structuredClone(_client);
}

export async function upsertClientOrgProperty(
  item: ProperyItem
): Promise<ClientOrgProperties> {
  const i = _client.properties.findIndex((p) => p.key === item.key);
  if (i >= 0) {
    _client.properties[i] = item;
  } else {
    _client.properties.push(item);
  }
  return structuredClone(_client);
}

export async function deleteClientOrgProperty(
  key: string
): Promise<ClientOrgProperties> {
  _client.properties = _client.properties.filter((p) => p.key !== key);
  return structuredClone(_client);
}

const _actions = new Map<string, ActionProperties>();

export async function getActionProperties(
  blueprintId: string
): Promise<ActionProperties> {
  if (!_actions.has(blueprintId)) {
    _actions.set(blueprintId, {
      blueprintId,
      properties: [
        { key: "priority", value: "normal" },
        { key: "notifyOwner", value: true },
      ],
    });
  }

  return structuredClone(_actions.get(blueprintId)!);
}

export async function upsertActionProperty(
  blueprintId: string,
  item: ProperyItem
): Promise<ActionProperties> {
  const actionProps = await getActionProperties(blueprintId);
  const i = actionProps.properties.findIndex((p) => p.key === item.key);
  if (i >= 0) {
    actionProps.properties[i] = item;
  } else {
    actionProps.properties.push(item);
  }
  _actions.set(blueprintId, actionProps);
  return structuredClone(actionProps);
}

export async function deleteActionProperty(
  blueprintId: string,
  key: string
): Promise<ActionProperties> {
  const actionProps = await getActionProperties(blueprintId);
  actionProps.properties = actionProps.properties.filter((p) => p.key !== key);
  _actions.set(blueprintId, actionProps);
  return structuredClone(actionProps);
}
