import { useState, useEffect } from "react";
import { AuthGuard } from "@/components/AuthGuard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { supabase } from "@/integrations/external-supabase/client";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { ArrowLeft, BookOpen, ExternalLink } from "lucide-react";

interface Topic {
  id: string;
  topic_name: string;
  learning_area: string;
  element: string;
  competency_level: string;
  progression_step: string | null;
  description: string | null;
  learning_objectives: string | null;
  resources_link: string | null;
  sub_topics: any;
}

const StudentLearningMaterials = () => {
  const navigate = useNavigate();
  const [topics, setTopics] = useState<Topic[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedLearningArea, setSelectedLearningArea] = useState<string | null>(null);

  useEffect(() => {
    fetchTopics();
  }, []);

  const fetchTopics = async () => {
    try {
      const { data, error } = await supabase
        .from("topics")
        .select("*")
        .order("learning_area", { ascending: true });

      if (error) throw error;
      setTopics(data || []);
    } catch (error: any) {
      toast.error("Failed to load topics");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const learningAreas = [...new Set(topics.map(t => t.learning_area))];
  const filteredTopics = selectedLearningArea 
    ? topics.filter(t => t.learning_area === selectedLearningArea)
    : topics;

  return (
    <AuthGuard requiredRole="student">
      <div className="min-h-screen" style={{ background: "var(--gradient-hero)" }}>
        <header className="border-b bg-card/50 backdrop-blur">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <Button variant="ghost" onClick={() => navigate("/student")}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Button>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-6 py-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-2">Learning Materials</h2>
            <p className="text-muted-foreground">Browse topics and resources for your studies</p>
          </div>

          <div className="mb-6 flex gap-2 flex-wrap">
            <Button
              variant={selectedLearningArea === null ? "default" : "outline"}
              onClick={() => setSelectedLearningArea(null)}
            >
              All Areas
            </Button>
            {learningAreas.map(area => (
              <Button
                key={area}
                variant={selectedLearningArea === area ? "default" : "outline"}
                onClick={() => setSelectedLearningArea(area)}
              >
                {area}
              </Button>
            ))}
          </div>

          {loading ? (
            <p className="text-center py-8 text-muted-foreground">Loading materials...</p>
          ) : filteredTopics.length === 0 ? (
            <p className="text-center py-8 text-muted-foreground">No topics available</p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {filteredTopics.map(topic => (
                <Card key={topic.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <BookOpen className="w-5 h-5 text-primary" />
                          {topic.topic_name}
                        </CardTitle>
                        <CardDescription className="mt-2">
                          {topic.learning_area} • {topic.element}
                        </CardDescription>
                      </div>
                      <div className="flex flex-col gap-1">
                        {topic.progression_step && (
                          <span className="px-2 py-1 bg-primary/10 text-primary rounded text-xs font-medium">
                            {topic.progression_step}
                          </span>
                        )}
                        <span className="px-2 py-1 bg-secondary/10 text-secondary-foreground rounded text-xs font-medium">
                          {topic.competency_level.charAt(0).toUpperCase() + topic.competency_level.slice(1)}
                        </span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {topic.description && (
                      <p className="text-sm text-muted-foreground">{topic.description}</p>
                    )}
                    
                    {topic.learning_objectives && (
                      <div>
                        <h4 className="text-sm font-semibold mb-1">Learning Objectives</h4>
                        <p className="text-sm text-muted-foreground">{topic.learning_objectives}</p>
                      </div>
                    )}

                    {Array.isArray(topic.sub_topics) && topic.sub_topics.length > 0 && (
                      <div>
                        <h4 className="text-sm font-semibold mb-2">Sub-topics</h4>
                        <ul className="list-disc list-inside space-y-1">
                          {topic.sub_topics.map((subTopic: string, idx: number) => (
                            <li key={idx} className="text-sm text-muted-foreground">{subTopic}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {topic.resources_link && (
                      <Button variant="outline" size="sm" asChild className="w-full">
                        <a href={topic.resources_link} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="mr-2 h-4 w-4" />
                          View Resources
                        </a>
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </main>
      </div>
    </AuthGuard>
  );
};

export default StudentLearningMaterials;
