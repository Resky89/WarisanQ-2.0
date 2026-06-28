'use client';

import React, { useMemo } from 'react';
import { ReactFlow, Background, Controls, MiniMap, NodeTypes } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import CustomHeirNode from './CustomHeirNode';
import type { PenerimaWarisan, AhliWarisData } from '@/app/lib/faraidh/types';
import { buildFlowData } from '@/lib/react-flow-utils';

interface HeirsFlowDiagramProps {
  ahliWarisInput: AhliWarisData;
  penerimaList: PenerimaWarisan[];
}

export const HeirsFlowDiagram: React.FC<HeirsFlowDiagramProps> = ({
  ahliWarisInput,
  penerimaList,
}) => {
  // Define custom node types mapping
  const nodeTypes = useMemo<NodeTypes>(
    () => ({
      customHeir: CustomHeirNode,
    }),
    []
  );

  // Generate nodes and edges dynamically based on calculations
  const { nodes, edges } = useMemo(() => {
    return buildFlowData(ahliWarisInput, penerimaList);
  }, [ahliWarisInput, penerimaList]);

  return (
    <div className="w-full h-[550px] bg-[#F7F6F0]/50 border border-[#1E4632]/10 rounded-2xl overflow-hidden relative shadow-inner">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        minZoom={0.5}
        maxZoom={1.5}
        nodesConnectable={false}
        nodesDraggable={true}
        className="text-[#1E4632]"
      >
        <Background gap={16} size={1} color="#e4e4e7" />
        <Controls showInteractive={false} className="bg-white border border-zinc-200 rounded-lg overflow-hidden shadow-sm" />
        <MiniMap
          nodeStrokeWidth={3}
          zoomable
          pannable
          maskColor="rgba(240, 240, 240, 0.6)"
          className="bg-white border border-zinc-200 rounded-lg overflow-hidden shadow-sm hidden sm:block"
        />
      </ReactFlow>
    </div>
  );
};
