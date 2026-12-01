import { useMemo } from "react";

interface Topic {
  id: string;
  topic_name: string;
  learning_area: string;
  element: string;
  competency_level: string;
  sub_topics: any;
}

interface CurriculumDiagramProps {
  topics: Topic[];
}

export const CurriculumDiagram = ({ topics }: CurriculumDiagramProps) => {
  const mermaidCode = useMemo(() => {
    const learningAreas = new Map<string, Topic[]>();
    
    topics.forEach(topic => {
      if (!learningAreas.has(topic.learning_area)) {
        learningAreas.set(topic.learning_area, []);
      }
      learningAreas.get(topic.learning_area)!.push(topic);
    });

    let diagram = "graph TD\n";
    diagram += "    Root[Cybersecurity Curriculum]\n";
    
    let areaIndex = 0;
    learningAreas.forEach((areaTopics, areaName) => {
      const areaId = `Area${areaIndex}`;
      const safeAreaName = areaName.replace(/[^a-zA-Z0-9]/g, '_');
      diagram += `    Root --> ${areaId}["${areaName}"]\n`;
      
      areaTopics.forEach((topic, topicIndex) => {
        const topicId = `${safeAreaName}_Topic${topicIndex}`;
        const competencyColor = {
          emerging: "fill:#e3f2fd",
          developing: "fill:#fff3e0",
          securing: "fill:#fff9c4",
          consolidating: "fill:#e8f5e9",
          mastering: "fill:#f3e5f5"
        }[topic.competency_level] || "fill:#ffffff";
        
        diagram += `    ${areaId} --> ${topicId}["${topic.topic_name}<br/>(${topic.competency_level})"]\n`;
        diagram += `    style ${topicId} ${competencyColor}\n`;
        
        if (Array.isArray(topic.sub_topics) && topic.sub_topics.length > 0) {
          topic.sub_topics.slice(0, 3).forEach((subTopic: string, subIndex: number) => {
            const subTopicId = `${topicId}_Sub${subIndex}`;
            const shortSubTopic = subTopic.length > 30 ? subTopic.substring(0, 27) + "..." : subTopic;
            diagram += `    ${topicId} -.-> ${subTopicId}["${shortSubTopic}"]\n`;
          });
        }
      });
      
      areaIndex++;
    });

    return diagram;
  }, [topics]);

  return (
    <div className="w-full overflow-x-auto">
      <div dangerouslySetInnerHTML={{ __html: `<lov-mermaid>${mermaidCode}</lov-mermaid>` }} />
    </div>
  );
};
