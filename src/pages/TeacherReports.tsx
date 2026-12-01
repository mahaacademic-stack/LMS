import { AuthGuard } from "@/components/AuthGuard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/external-supabase/client";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { ArrowLeft, GraduationCap, TrendingUp, User } from "lucide-react";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";

interface StudentProgress {
  id: string;
  student_id: string;
  topic_id: string;
  current_competency: string;
  completion_percentage: number;
  updated_at: string;
  profiles?: {
    full_name: string;
    email: string;
  };
  topics?: {
    topic_name: string;
    learning_area: string;
  };
}

interface Assessment {
  id: string;
  student_id: string;
  topic_id: string;
  competency_level: string;
  rating: number;
  feedback: string;
  assessed_at: string;
  profiles?: {
    full_name: string;
  };
  topics?: {
    topic_name: string;
  };
}

const TeacherReports = () => {
  const navigate = useNavigate();
  const [progress, setProgress] = useState<StudentProgress[]>([]);
  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [progressRes, assessmentsRes] = await Promise.all([
        supabase
          .from("student_progress")
          .select(`
            *,
            profiles!student_id (full_name, email),
            topics!topic_id (topic_name, learning_area)
          `)
          .order("updated_at", { ascending: false })
          .limit(50),
        supabase
          .from("assessments")
          .select(`
            *,
            profiles!student_id (full_name),
            topics!topic_id (topic_name)
          `)
          .order("assessed_at", { ascending: false })
          .limit(20)
      ]);

      if (progressRes.error) throw progressRes.error;
      if (assessmentsRes.error) throw assessmentsRes.error;

      setProgress(progressRes.data || []);
      setAssessments(assessmentsRes.data || []);
    } catch (error: any) {
      toast.error("Failed to load reports: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const getCompetencyColor = (level: string) => {
    const colors: Record<string, string> = {
      emerging: "bg-red-500",
      developing: "bg-orange-500",
      securing: "bg-yellow-500",
      consolidating: "bg-blue-500",
      mastering: "bg-green-500"
    };
    return colors[level] || "bg-gray-500";
  };

  return (
    <AuthGuard requiredRole="teacher">
      <div className="min-h-screen" style={{ background: "var(--gradient-hero)" }}>
        <header className="border-b bg-card/50 backdrop-blur">
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-primary" />
              <h1 className="text-xl font-bold">Progress Reports</h1>
            </div>
            <Button variant="outline" onClick={() => navigate("/teacher")}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Button>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-6 py-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-2">Student Performance Reports</h2>
            <p className="text-muted-foreground">Track student progress and assessment results</p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2 mb-8">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  <CardTitle>Recent Student Progress</CardTitle>
                </div>
                <CardDescription>Latest updates on student competency levels</CardDescription>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <p className="text-center py-8 text-muted-foreground">Loading progress...</p>
                ) : progress.length === 0 ? (
                  <p className="text-center py-8 text-muted-foreground">No progress data available</p>
                ) : (
                  <div className="space-y-4">
                    {progress.slice(0, 10).map((item) => (
                      <div key={item.id} className="border rounded-lg p-4 space-y-2">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4 text-muted-foreground" />
                            <span className="font-medium">{item.profiles?.full_name || "Unknown Student"}</span>
                          </div>
                          <Badge className={getCompetencyColor(item.current_competency)}>
                            {item.current_competency}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{item.topics?.topic_name}</p>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-secondary rounded-full h-2">
                            <div 
                              className="bg-primary h-2 rounded-full transition-all" 
                              style={{ width: `${item.completion_percentage || 0}%` }}
                            />
                          </div>
                          <span className="text-xs text-muted-foreground">{item.completion_percentage || 0}%</span>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Updated: {new Date(item.updated_at).toLocaleDateString()}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  <CardTitle>Recent Assessments</CardTitle>
                </div>
                <CardDescription>Latest student assessments and ratings</CardDescription>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <p className="text-center py-8 text-muted-foreground">Loading assessments...</p>
                ) : assessments.length === 0 ? (
                  <p className="text-center py-8 text-muted-foreground">No assessments available</p>
                ) : (
                  <div className="space-y-4">
                    {assessments.map((assessment) => (
                      <div key={assessment.id} className="border rounded-lg p-4 space-y-2">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4 text-muted-foreground" />
                            <span className="font-medium">{assessment.profiles?.full_name || "Unknown Student"}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className={getCompetencyColor(assessment.competency_level)}>
                              {assessment.competency_level}
                            </Badge>
                            <Badge variant="outline">{assessment.rating}/10</Badge>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground">{assessment.topics?.topic_name}</p>
                        {assessment.feedback && (
                          <p className="text-sm italic border-l-2 border-primary pl-3">"{assessment.feedback}"</p>
                        )}
                        <p className="text-xs text-muted-foreground">
                          Assessed: {new Date(assessment.assessed_at).toLocaleDateString()}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </AuthGuard>
  );
};

export default TeacherReports;
