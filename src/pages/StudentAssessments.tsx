import { useState, useEffect } from "react";
import { AuthGuard } from "@/components/AuthGuard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/external-supabase/client";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { ArrowLeft, Award, Star } from "lucide-react";

interface Assessment {
  id: string;
  feedback: string | null;
  rating: number;
  competency_level: string;
  assessed_at: string;
  topics: {
    topic_name: string;
    learning_area: string;
  }[];
  profiles: {
    full_name: string;
  }[];
}

const StudentAssessments = () => {
  const navigate = useNavigate();
  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAssessments();
  }, []);

  const fetchAssessments = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        toast.error("Please log in to view assessments");
        navigate("/auth");
        return;
      }

      const { data, error } = await supabase
        .from("assessments")
        .select(`
          id,
          feedback,
          rating,
          competency_level,
          assessed_at,
          topics!topic_id (
            topic_name,
            learning_area
          ),
          profiles!teacher_id (
            full_name
          )
        `)
        .eq("student_id", user.id)
        .order("assessed_at", { ascending: false });

      if (error) throw error;
      setAssessments(data || []);
    } catch (error: any) {
      toast.error("Failed to load assessments");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getCompetencyColor = (level: string) => {
    const colors: Record<string, string> = {
      emerging: "bg-blue-100 text-blue-800",
      developing: "bg-yellow-100 text-yellow-800",
      securing: "bg-orange-100 text-orange-800",
      consolidating: "bg-green-100 text-green-800",
      mastering: "bg-purple-100 text-purple-800"
    };
    return colors[level] || "bg-gray-100 text-gray-800";
  };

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
            <h2 className="text-3xl font-bold mb-2">My Assessments</h2>
            <p className="text-muted-foreground">View your assessment results and teacher feedback</p>
          </div>

          {loading ? (
            <p className="text-center py-8 text-muted-foreground">Loading assessments...</p>
          ) : assessments.length === 0 ? (
            <Card>
              <CardContent className="py-8">
                <p className="text-center text-muted-foreground">No assessments yet</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {assessments.map(assessment => (
                <Card key={assessment.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Award className="w-5 h-5 text-primary" />
                  {assessment.topics?.[0]?.topic_name}
                </CardTitle>
                <CardDescription className="mt-2">
                  {assessment.topics?.[0]?.learning_area} • Assessed by {assessment.profiles?.[0]?.full_name}
                </CardDescription>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCompetencyColor(assessment.competency_level)}`}>
                          {assessment.competency_level.charAt(0).toUpperCase() + assessment.competency_level.slice(1)}
                        </span>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${i < assessment.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {assessment.feedback && (
                      <div>
                        <h4 className="text-sm font-semibold mb-1">Teacher Feedback</h4>
                        <p className="text-sm text-muted-foreground">{assessment.feedback}</p>
                      </div>
                    )}
                    <p className="text-xs text-muted-foreground">
                      Assessed on {new Date(assessment.assessed_at).toLocaleDateString()}
                    </p>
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

export default StudentAssessments;
