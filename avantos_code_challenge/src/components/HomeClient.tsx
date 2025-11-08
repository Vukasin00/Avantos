"use client";

import { BlueprintGraph, FieldMapping } from "@/types/graph";
import { useState } from "react";
import JourneyCanvas from "./JurneyCanvas";
import FormSidebar from "./FormSidebar";
import MapFromModal from "./MapFromModal";

type Props = { graph: BlueprintGraph };

export default function HomeClient({ graph }: Props) {
  const [g, setG] = useState<BlueprintGraph>(graph);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);

  const [mapForField, setMapForField] = useState<string | null>(null);

  function openMapModal(fieldKey: string) {
    setMapForField(fieldKey);
  }

  function saveMapping(mapping: FieldMapping) {
    if (!selectedNodeId || !mapForField) return;

    setG((prev) => {
      const copy: BlueprintGraph = structuredClone(prev);
      const node = copy.nodes.find((n) => n.id === selectedNodeId);
      if (!node) return prev;

      node.data.input_mappings = node.data.input_mappings || {};
      node.data.input_mappings[mapForField] = mapping;
      return copy;
    });
  }

  return (
    <div className="container-fluid py-3">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h1 className="h4 m0">Journey Builder - Vukasin</h1>
      </div>
      <JourneyCanvas
        graph={g}
        onSelectNode={(nodeId) => {
          setSelectedNodeId(nodeId);
          setSidebarOpen(true);
        }}
      />

      <FormSidebar
        graph={g}
        selectedNodeId={selectedNodeId}
        show={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onRequestMap={(fieldKey) => openMapModal(fieldKey)}
      />

      {selectedNodeId && mapForField && (
        <MapFromModal
          key={`${selectedNodeId}:${mapForField}`}
          show={true}
          onClose={() => setMapForField(null)}
          graph={g}
          targetNodeId={selectedNodeId}
          targetFieldKey={mapForField}
          onSave={(mapping) => {
            saveMapping(mapping);
            setMapForField(null);
          }}
        />
      )}
    </div>
  );
}
