import { useMemo, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

interface Topic {
  id: string;
  topic_name: string;
  learning_area: string;
  element: string;
  competency_level: string;
  progression_step: string | null;
  sub_topics?: any;
}

interface SequentialFlowDiagramProps {
  topics: Topic[];
  onTopicsReorder?: (topics: Topic[]) => void;
}

const COMPETENCY_ORDER = {
  emerging: 1,
  developing: 2,
  securing: 3,
  consolidating: 4,
  mastering: 5
};

const COMPETENCY_COLORS = {
  emerging: "#3b82f6",
  developing: "#f59e0b",
  securing: "#eab308",
  consolidating: "#10b981",
  mastering: "#8b5cf6"
};

export const SequentialFlowDiagram = ({ topics, onTopicsReorder }: SequentialFlowDiagramProps) => {
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [localTopics, setLocalTopics] = useState(topics);

  // Sync localTopics with topics prop when it changes (for filtering)
  useMemo(() => {
    setLocalTopics(topics);
  }, [topics]);

  // Sort topics by competency level and progression step
  const sortedTopics = useMemo(() => {
    return [...localTopics].sort((a, b) => {
      const levelA = COMPETENCY_ORDER[a.competency_level as keyof typeof COMPETENCY_ORDER] || 0;
      const levelB = COMPETENCY_ORDER[b.competency_level as keyof typeof COMPETENCY_ORDER] || 0;
      
      if (levelA !== levelB) {
        return levelA - levelB;
      }
      
      // Sort by progression step if competency levels are equal
      const stepA = a.progression_step || "";
      const stepB = b.progression_step || "";
      return stepA.localeCompare(stepB);
    });
  }, [localTopics]);

  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;

    const newTopics = [...localTopics];
    const draggedTopic = newTopics[draggedIndex];
    newTopics.splice(draggedIndex, 1);
    newTopics.splice(index, 0, draggedTopic);
    
    setLocalTopics(newTopics);
    setDraggedIndex(index);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
    if (onTopicsReorder) {
      onTopicsReorder(localTopics);
    }
  };

  const isPrerequisite = (currentIndex: number, targetIndex: number) => {
    if (hoveredIndex === null) return false;
    return currentIndex < hoveredIndex && targetIndex === hoveredIndex;
  };

  if (sortedTopics.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <p>Select topics to see the learning journey flow</p>
      </div>
    );
  }

  // Calculate layout - snake pattern with 5 items per row for better flow
  const itemsPerRow = 5;
  const nodeRadius = 28;
  const horizontalSpacing = 180;
  const verticalSpacing = 200;
  const startX = 120;
  const startY = 100;

  return (
    <>
      <Dialog open={selectedTopic !== null} onOpenChange={(open) => !open && setSelectedTopic(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{selectedTopic?.topic_name}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Learning Area</p>
                <p className="text-base">{selectedTopic?.learning_area}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Element</p>
                <p className="text-base">{selectedTopic?.element}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Competency Level</p>
                <Badge 
                  className="mt-1 capitalize"
                  style={{ 
                    backgroundColor: COMPETENCY_COLORS[selectedTopic?.competency_level as keyof typeof COMPETENCY_COLORS] || "#6b7280",
                    color: "white"
                  }}
                >
                  {selectedTopic?.competency_level}
                </Badge>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Progression Step</p>
                <p className="text-base">{selectedTopic?.progression_step || "N/A"}</p>
              </div>
            </div>
            {selectedTopic?.sub_topics && Array.isArray(selectedTopic.sub_topics) && selectedTopic.sub_topics.length > 0 && (
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-2">Sub Topics</p>
                <Card className="p-4">
                  <ul className="list-disc list-inside space-y-1">
                    {selectedTopic.sub_topics.map((subTopic: string, idx: number) => (
                      <li key={idx} className="text-sm">{subTopic}</li>
                    ))}
                  </ul>
                </Card>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      <div className="w-full overflow-x-auto bg-gradient-to-br from-background via-background to-muted/20 rounded-lg p-8">
        {/* Journey Title */}
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-foreground mb-2">Sequential Learning Journey</h3>
          <p className="text-muted-foreground">Follow the path to see how topics build upon each other</p>
        </div>
        
        <svg
        width={Math.max(1000, horizontalSpacing * itemsPerRow + 240)} 
        height={Math.ceil(sortedTopics.length / itemsPerRow) * verticalSpacing + 160}
        className="mx-auto"
      >
        <defs>
          <marker
            id="arrowhead"
            markerWidth="12"
            markerHeight="12"
            refX="10"
            refY="4"
            orient="auto"
          >
            <polygon points="0 0, 12 4, 0 8" fill="hsl(var(--primary))" />
          </marker>
          <marker
            id="arrowhead-highlight"
            markerWidth="12"
            markerHeight="12"
            refX="10"
            refY="4"
            orient="auto"
          >
            <polygon points="0 0, 12 4, 0 8" fill="hsl(var(--primary))" opacity="1" />
          </marker>
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <filter id="shadow">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.3"/>
          </filter>
        </defs>

        {/* Background grid pattern for visual guidance */}
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="hsl(var(--muted))" strokeWidth="0.5" opacity="0.1"/>
        </pattern>
        <rect width="100%" height="100%" fill="url(#grid)" />

        {/* Draw path background for visual continuity */}
        {sortedTopics.map((topic, index) => {
          if (index === sortedTopics.length - 1) return null;

          const rowIndex = Math.floor(index / itemsPerRow);
          const colIndex = index % itemsPerRow;
          const isReversedRow = rowIndex % 2 === 1;
          
          const nextRowIndex = Math.floor((index + 1) / itemsPerRow);
          const nextColIndex = (index + 1) % itemsPerRow;
          const isNextReversedRow = nextRowIndex % 2 === 1;

          const x1 = startX + (isReversedRow ? (itemsPerRow - 1 - colIndex) : colIndex) * horizontalSpacing;
          const y1 = startY + rowIndex * verticalSpacing;
          
          const x2 = startX + (isNextReversedRow ? (itemsPerRow - 1 - nextColIndex) : nextColIndex) * horizontalSpacing;
          const y2 = startY + nextRowIndex * verticalSpacing;

          const isRowChange = rowIndex !== nextRowIndex;
          const isHighlighted = isPrerequisite(index, index + 1);
          
          if (isRowChange) {
            const midY = (y1 + y2) / 2;
            const controlX = (x1 + x2) / 2;
            return (
              <g key={`connection-${index}`}>
                {/* Background path for thickness */}
                <path
                  d={`M ${x1} ${y1 + nodeRadius} 
                      Q ${x1} ${midY}, ${controlX} ${midY}
                      T ${x2} ${y2 - nodeRadius}`}
                  stroke="hsl(var(--muted))"
                  strokeWidth="8"
                  fill="none"
                  opacity="0.2"
                />
                {/* Main path */}
                <path
                  d={`M ${x1} ${y1 + nodeRadius} 
                      Q ${x1} ${midY}, ${controlX} ${midY}
                      T ${x2} ${y2 - nodeRadius}`}
                  stroke={isHighlighted ? "hsl(var(--primary))" : "hsl(var(--primary))"}
                  strokeWidth="4"
                  fill="none"
                  markerEnd={isHighlighted ? "url(#arrowhead-highlight)" : "url(#arrowhead)"}
                  opacity={isHighlighted ? "1" : "0.7"}
                  strokeDasharray={isHighlighted ? "8,4" : "none"}
                />
              </g>
            );
          } else {
            return (
              <g key={`connection-${index}`}>
                {/* Background line */}
                <line
                  x1={x1 + (x2 > x1 ? nodeRadius : -nodeRadius)}
                  y1={y1}
                  x2={x2 + (x2 > x1 ? -nodeRadius : nodeRadius)}
                  y2={y2}
                  stroke="hsl(var(--muted))"
                  strokeWidth="8"
                  opacity="0.2"
                />
                {/* Main line */}
                <line
                  x1={x1 + (x2 > x1 ? nodeRadius : -nodeRadius)}
                  y1={y1}
                  x2={x2 + (x2 > x1 ? -nodeRadius : nodeRadius)}
                  y2={y2}
                  stroke="hsl(var(--primary))"
                  strokeWidth="4"
                  markerEnd={isHighlighted ? "url(#arrowhead-highlight)" : "url(#arrowhead)"}
                  opacity={isHighlighted ? "1" : "0.7"}
                  strokeDasharray={isHighlighted ? "8,4" : "none"}
                />
              </g>
            );
          }
        })}

        {/* Draw nodes */}
        {sortedTopics.map((topic, index) => {
          const rowIndex = Math.floor(index / itemsPerRow);
          const colIndex = index % itemsPerRow;
          const isReversedRow = rowIndex % 2 === 1;
          
          const x = startX + (isReversedRow ? (itemsPerRow - 1 - colIndex) : colIndex) * horizontalSpacing;
          const y = startY + rowIndex * verticalSpacing;

          const color = COMPETENCY_COLORS[topic.competency_level as keyof typeof COMPETENCY_COLORS] || "#6b7280";

          const isHovered = hoveredIndex === index;
          const isDragging = draggedIndex === index;
          const showPrerequisite = hoveredIndex !== null && index < hoveredIndex;

          return (
            <g 
              key={topic.id}
              style={{ cursor: "pointer" }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={() => setSelectedTopic(topic)}
            >
              {/* Draggable area */}
              <foreignObject
                x={x - nodeRadius * 2}
                y={y - nodeRadius * 2}
                width={nodeRadius * 4}
                height={nodeRadius * 4}
              >
                <div
                  draggable
                  onDragStart={() => handleDragStart(index)}
                  onDragOver={(e) => handleDragOver(e, index)}
                  onDragEnd={handleDragEnd}
                  className="w-full h-full"
                />
              </foreignObject>

              {/* Node outer ring for emphasis */}
              <circle
                cx={x}
                cy={y}
                r={nodeRadius + 4}
                fill="none"
                stroke={color}
                strokeWidth="2"
                opacity={isHovered || showPrerequisite ? "0.4" : "0"}
                className="transition-opacity duration-200"
              />
              
              {/* Node circle with shadow */}
              <circle
                cx={x}
                cy={y}
                r={nodeRadius}
                fill={color}
                stroke="white"
                strokeWidth={isHovered || showPrerequisite ? "5" : "4"}
                opacity={isDragging ? "0.5" : "1"}
                filter={isHovered ? "url(#glow)" : "url(#shadow)"}
              />
              
              {/* Step number with background */}
              <circle
                cx={x}
                cy={y - 2}
                r="16"
                fill="white"
                opacity={isHovered ? "0.3" : "0.2"}
              />
              <text
                x={x}
                y={y}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="white"
                fontSize="16"
                fontWeight="bold"
                style={{ textShadow: '0 1px 3px rgba(0,0,0,0.3)' }}
              >
                {index + 1}
              </text>

              {/* Topic name */}
              <text
                x={x}
                y={y + nodeRadius + 20}
                textAnchor="middle"
                fill="hsl(var(--foreground))"
                fontSize="13"
                fontWeight="600"
                className="max-w-[160px]"
              >
                {topic.topic_name.length > 25 
                  ? topic.topic_name.substring(0, 25) + "..." 
                  : topic.topic_name}
              </text>

              {/* Learning area */}
              <text
                x={x}
                y={y + nodeRadius + 38}
                textAnchor="middle"
                fill="hsl(var(--muted-foreground))"
                fontSize="11"
              >
                {topic.learning_area}
              </text>

              {/* Progression step badge */}
              {topic.progression_step && (
                <g>
                  <rect
                    x={x - 20}
                    y={y + nodeRadius + 48}
                    width="40"
                    height="18"
                    rx="9"
                    fill={color}
                    opacity="0.2"
                  />
                  <text
                    x={x}
                    y={y + nodeRadius + 58}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill={color}
                    fontSize="10"
                    fontWeight="600"
                  >
                    {topic.progression_step}
                  </text>
                </g>
              )}

              {/* Competency level badge */}
              <g>
                <rect
                  x={x - 35}
                  y={y + nodeRadius + 70}
                  width="70"
                  height="18"
                  rx="9"
                  fill={color}
                  opacity="0.15"
                />
                <text
                  x={x}
                  y={y + nodeRadius + 80}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill={color}
                  fontSize="9"
                  fontWeight="600"
                  className="capitalize"
                >
                  {topic.competency_level}
                </text>
              </g>
            </g>
          );
        })}

        {/* Journey progress indicators */}
        <g transform={`translate(20, ${startY - 40})`}>
          <text x="0" y="0" fill="hsl(var(--muted-foreground))" fontSize="13" fontWeight="600">
            📍 Start
          </text>
        </g>
        <g transform={`translate(${Math.max(1000, horizontalSpacing * itemsPerRow + 240) - 80}, ${startY + Math.floor((sortedTopics.length - 1) / itemsPerRow) * verticalSpacing})`}>
          <text x="0" y="0" fill="hsl(var(--muted-foreground))" fontSize="13" fontWeight="600">
            🎯 Goal
          </text>
        </g>

        {/* Legend */}
        <g transform={`translate(${startX}, ${Math.ceil(sortedTopics.length / itemsPerRow) * verticalSpacing + 40})`}>
          <rect x="-10" y="-15" width={itemsPerRow * 130 + 20} height="60" rx="8" fill="hsl(var(--muted))" opacity="0.1" />
          <text x="0" y="0" fill="hsl(var(--foreground))" fontSize="14" fontWeight="700">
            🎨 Competency Level Guide
          </text>
          {Object.entries(COMPETENCY_COLORS).map(([level, color], idx) => (
            <g key={level} transform={`translate(${idx * 140}, 25)`}>
              <circle cx="10" cy="0" r="8" fill={color} stroke="white" strokeWidth="2" />
              <text x="24" y="5" fill="hsl(var(--foreground))" fontSize="12" fontWeight="500" className="capitalize">
                {level}
              </text>
            </g>
          ))}
        </g>
      </svg>
      
      <div className="mt-6 text-center space-y-2">
        <p className="text-sm font-medium text-foreground">
          💡 Interactive Features
        </p>
        <div className="flex gap-4 justify-center text-sm text-muted-foreground">
          <span>🖱️ Click nodes for details</span>
          <span>•</span>
          <span>🔄 Drag to reorder</span>
          <span>•</span>
          <span>✨ Hover to see prerequisites</span>
        </div>
      </div>
    </div>
    </>
  );
};
