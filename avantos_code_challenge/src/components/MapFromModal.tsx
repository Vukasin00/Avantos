"use client";

import { areFieldsCompatible } from "@/lib/compat";
import { getFormModelByComponentId } from "@/lib/forms";
import { buildAvailableDataSources } from "@/services/datasource";
import { SourceOption } from "@/types/datasource";
import {
  BlueprintGraph,
  FieldMapping,
  FieldSchemaProperty,
  GraphNode,
} from "@/types/graph";
import React, { useMemo } from "react";
import { Button, Form, FormGroup, Modal } from "react-bootstrap";
import { ta } from "zod/locales";

type Props = {
  show: boolean;
  onClose: () => void;
  graph: BlueprintGraph;
  targetNodeId: string;
  targetFieldKey: string;
  onSave: (mapping: FieldMapping) => void;
};

export default function MapFromModal({
  show,
  onClose,
  graph,
  targetNodeId,
  targetFieldKey,
  onSave,
}: Props) {
  const targetNode: GraphNode | undefined = graph.nodes.find(
    (n) => n.id === targetNodeId
  );

  const targetForm = targetNode
    ? getFormModelByComponentId(graph, targetNode.data.component_id)
    : undefined;
  const targetFieldSchema: FieldSchemaProperty | undefined =
    targetForm?.field_schema.properties[targetFieldKey];

  const [sources, setSources] = React.useState<SourceOption[]>([]);
  const [sourceId, SetSourceId] = React.useState<string>("");
  const [sourceField, setSourceField] = React.useState<string>("");

  React.useEffect(() => {
    let isMounted = true;
    if (!show) return;

    (async () => {
      const list = await buildAvailableDataSources(graph, targetNodeId);
      if (!isMounted) return;

      setSources(list);

      const first = list.find(
        (s) =>
          (s.fields.length > 0 &&
            s.fields.some((f) =>
              targetFieldSchema
                ? areFieldsCompatible(f.schema, targetFieldSchema)
                : true
            )) ??
          list.find((s) => s.fields.length > 0)
      );

      if (first) {
        SetSourceId(first.id);
        const compat =
          first.fields.find((f) =>
            targetFieldSchema
              ? areFieldsCompatible(f.schema, targetFieldSchema)
              : true
          ) ?? first.fields[0];
      } else {
        SetSourceId("");
        setSourceField("");
      }
    })();
    return () => {
      isMounted = false;
    };
  }, [show, graph, targetNodeId, targetFieldSchema]);

  const currentSource = useMemo(
    () => sources.find((s) => s.id === sourceId),
    [sources, sourceId]
  );

  const currentFields = useMemo(() => {
    if (!currentSource) return [];
    if (!targetFieldSchema) return currentSource.fields.map((f) => f.key);

    return currentSource.fields
      .filter((f) => areFieldsCompatible(targetFieldSchema, f.schema))
      .map((f) => f.key);
  }, [currentSource, targetFieldSchema]);

  const effectiveSourceField = useMemo(() => {
    return sourceField && currentFields.includes(sourceField)
      ? sourceField
      : currentFields[0] ?? "";
  }, [sourceField, currentFields]);

  function handleSave() {
    if (!effectiveSourceField) return;
    onSave({
      sourceNodeId: sourceId,
      sourceFieldPath: effectiveSourceField,
      transform: "identity",
    });
    onClose();
  }

  return (
    <Modal show={show} onHide={onClose}>
      <Modal.Header closeButton>
        <Modal.Title>Map {targetFieldKey} from...</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {!targetFieldSchema ? (
          <div className="text-danger">Target field schema not found.</div>
        ) : sources.length === 0 ? (
          <div className="text-muted">No available sources</div>
        ) : (
          <>
            <Form.Group className="mb-3">
              <Form.Label>Source</Form.Label>
              <Form.Select
                value={sourceId}
                onChange={(e) => SetSourceId(e.target.value)}
              >
                <option value="">Select source</option>
                {sources.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-1">
              <Form.Label>Field</Form.Label>
              <Form.Select
                value={effectiveSourceField}
                onChange={(e) => setSourceField(e.target.value)}
                disabled={!currentSource}
              >
                <option value="">Select...</option>
                {currentFields.map((fKey) => (
                  <option key={fKey} value={fKey}>
                    {fKey}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
            <div className="small text-muted mt-3">
              Target type: <code>{targetFieldSchema?.type}</code>
              {targetFieldSchema?.format ? (
                <>
                  {""}* format: <code>{targetFieldSchema.format}</code>
                </>
              ) : null}
              {targetFieldSchema?.avantos_type ? (
                <>
                  {""}* ui: <code>{targetFieldSchema.avantos_type}</code>
                </>
              ) : null}
            </div>
          </>
        )}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button
          variant="primary"
          onClick={() => handleSave()}
          disabled={!effectiveSourceField}
        >
          Save Mapping
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
