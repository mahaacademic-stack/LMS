import { AuthGuard } from "@/components/AuthGuard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CurriculumDiagram } from "@/components/CurriculumDiagram";
import { supabase } from "@/integrations/external-supabase/client";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { ArrowLeft, GraduationCap, Network } from "lucide-react";
import { useEffect, useState } from "react";

interface Topic {
  id: string;
  topic_name: string;
  learning_area: string;
  element: string;
  competency_level: string;
  progression_step: string;
  sub_topics: any;
}

const TeacherClasses = () => {
  const navigate = useNavigate();
  const [topics, setTopics] = useState<Topic[]>([]);
  const [loading, setLoading] = useState(true);
  const [showDiagram, setShowDiagram] = useState(false);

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
      toast.error("Failed to load topics: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthGuard requiredRole="teacher">
      <div className="min-h-screen" style={{ background: "var(--gradient-hero)" }}>
        <header className="border-b bg-card/50 backdrop-blur">
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-primary" />
              <h1 className="text-xl font-bold">Curriculum Journey</h1>
            </div>
            <Button variant="outline" onClick={() => navigate("/teacher")}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Button>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-6 py-8">
          <div className="mb-8 flex justify-between items-center">
            <div>
              <h2 className="text-3xl font-bold mb-2">Curriculum Overview</h2>
              <p className="text-muted-foreground">View the complete curriculum structure and topics</p>
            </div>
            <Button 
              onClick={() => setShowDiagram(!showDiagram)}
              variant={showDiagram ? "default" : "outline"}
            >
              <Network className="mr-2 h-4 w-4" />
              {showDiagram ? "Hide" : "Show"} Diagram
            </Button>
          </div>

          {showDiagram && topics.length > 0 && (
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Curriculum Structure Diagram</CardTitle>
                <CardDescription>Visual representation of learning areas, topics, and progression</CardDescription>
              </CardHeader>
              <CardContent>
                <CurriculumDiagram topics={topics} />
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle>Topics by Learning Area</CardTitle>
              <CardDescription>Complete list of curriculum topics organized by area</CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <p className="text-center py-8 text-muted-foreground">Loading topics...</p>
              ) : topics.length === 0 ? (
                <p className="text-center py-8 text-muted-foreground">No topics available</p>
              ) : (
                <div className="space-y-6">
                  {Array.from(new Set(topics.map(t => t.learning_area))).map(area => (
                    <div key={area}>
                      <h3 className="text-lg font-semibold mb-3 text-primary">{area}</h3>
                      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {topics
                          .filter(t => t.learning_area === area)
                          .map(topic => (
                            <Card key={topic.id} className="hover:shadow-lg transition-shadow">
                              <CardHeader className="pb-3">
                                <CardTitle className="text-base">{topic.topic_name}</CardTitle>
                                <CardDescription className="text-xs">
                                  {topic.element}
                                </CardDescription>
                              </CardHeader>
                              <CardContent className="pt-0">
                                <div className="space-y-1 text-sm">
                                  <div className="flex justify-between">
                                    <span className="text-muted-foreground">Level:</span>
                                    <span className="font-medium capitalize">{topic.competency_level}</span>
                                  </div>
                                  {topic.progression_step && (
                                    <div className="flex justify-between">
                                      <span className="text-muted-foreground">Step:</span>
                                      <span className="font-medium">{topic.progression_step}</span>
                                    </div>
                                  )}
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </main>
      </div>
    </AuthGuard>
  );
};

export default TeacherClasses;
