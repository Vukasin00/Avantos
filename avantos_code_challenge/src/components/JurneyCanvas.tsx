"use client";

import React, { use, useMemo, useState } from "react";
import ReactFlow, {
  Background,
  Controls,
  Node as RFNode,
  Edge as RFEdge,
} from "reactflow";
import "reactflow/dist/style.css";
import type { BlueprintGraph } from "@/types/graph";
import { on } from "events";

type Props = {
  graph: BlueprintGraph;
  onSelectNode?: (nodeId: string) => void;
};

export default function JourneyCanvas({ graph, onSelectNode }: Props) {
  const [rfNodes] = useState<RFNode[]>(
    graph.nodes.map((n) => ({
      id: n.id,
      position: { x: n.position.x, y: n.position.y },
      data: { label: n.data.name },
      type: "default",
    }))
  );

  const rfEdges = useMemo<RFEdge[]>(() => {
    return graph.edges.map((e, i) => ({
      id: `e-${i}`,
      source: e.source,
      target: e.target,
    }));
  }, [graph.edges]);

  return (
    <div
      style={{
        width: "100%",
        height: "70vh",
        border: "1px solid #ccc",
        borderRadius: 8,
      }}
    >
      <ReactFlow
        nodes={rfNodes}
        edges={rfEdges}
        onNodeClick={(_, node: RFNode) => {
          onSelectNode?.(node.id);
        }}
        fitView
      >
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}
