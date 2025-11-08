import { getFormModelByComponentId, getOrderedFields } from "@/lib/forms";
import { BlueprintGraph, GraphNode } from "@/types/graph";
import { Badge, ListGroup, Offcanvas } from "react-bootstrap";

type Props = {
  graph: BlueprintGraph;
  selectedNodeId: string | null;
  onClose: () => void;
  show: boolean;
  onRequestMap?: (fieldKey: string) => void;
};

export default function FormSidebar({
  graph,
  selectedNodeId,
  onClose,
  show,
  onRequestMap,
}: Props) {
  if (!selectedNodeId) return null;

  const node: GraphNode | undefined = graph.nodes.find(
    (n) => n.id === selectedNodeId
  );
  if (!node) return null;

  const form = getFormModelByComponentId(graph, node.data.component_id);
  if (!form) {
    return (
      <Offcanvas show={show} onHide={onClose} placement="end">
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>{node.data.name}</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <p className="text-muted">
            Form model not found for component_id: {node.data.component_id}.
          </p>
        </Offcanvas.Body>
      </Offcanvas>
    );
  }

  const ordered = getOrderedFields(form);

  return (
    <Offcanvas show={show} onHide={onClose} placement="end">
      <Offcanvas.Header closeButton>
        <Offcanvas.Title>{node.data.name}</Offcanvas.Title>
      </Offcanvas.Header>
      <Offcanvas.Body>
        <div className="mb-3">
          <div className="small text-secondary">Form model:</div>
          <code>{form.id}</code>
        </div>
        <ListGroup>
          {ordered.map(({ key }: { key: string }) => {
            const schema = form?.field_schema?.properties?.[key];
            const req = form?.field_schema?.required?.includes(key) ?? false;
            const mapped = node?.data?.input_mappings?.[key];

            return (
              <ListGroup.Item
                key={key}
                className="d-flex justify-content-between align-items-start"
              >
                <div className="me-auto">
                  <div className="fw-semibold">
                    {schema?.title ?? key}{" "}
                    {req ? (
                      <Badge bg="secondary" className="ms-1">
                        Required
                      </Badge>
                    ) : null}
                  </div>
                  <div className="text-muted small">
                    type: {schema?.type ?? "unknown"}
                    {schema?.format ? `, format: ${schema.format}` : ""}{" "}
                    {schema?.avantos_type
                      ? `, avantos_type: ${schema.avantos_type}`
                      : ""}
                  </div>
                  {mapped ? (
                    <div className="mt-1 small">
                      Prefill: <code>{mapped.sourceNodeId}</code> →{" "}
                      <code>{mapped.sourceFieldPath}</code>
                    </div>
                  ) : (
                    <div className="mt-1">
                      <button
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => {
                          onRequestMap?.(key);
                        }}
                      >
                        Map from...
                      </button>
                    </div>
                  )}
                </div>
              </ListGroup.Item>
            );
          })}
        </ListGroup>
      </Offcanvas.Body>
    </Offcanvas>
  );
}
