import { useState, useEffect } from "react";
import { AuthGuard } from "@/components/AuthGuard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { supabase } from "@/integrations/external-supabase/client";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { ArrowLeft, TrendingUp, Target } from "lucide-react";

interface StudentProgress {
  id: string;
  completion_percentage: number | null;
  current_competency: string;
  updated_at: string;
  last_accessed_at: string | null;
  topics: {
    topic_name: string;
    learning_area: string;
    element: string;
  }[];
}

const StudentProgressPage = () => {
  const navigate = useNavigate();
  const [progressData, setProgressData] = useState<StudentProgress[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalTopics: 0,
    averageCompletion: 0,
    emergingCount: 0,
    developingCount: 0,
    securingCount: 0,
    consolidatingCount: 0,
    masteringCount: 0
  });

  useEffect(() => {
    fetchProgress();
  }, []);

  const fetchProgress = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        toast.error("Please log in to view progress");
        navigate("/auth");
        return;
      }

      const { data, error } = await supabase
        .from("student_progress")
        .select(`
          id,
          completion_percentage,
          current_competency,
          updated_at,
          last_accessed_at,
          topics!topic_id (
            topic_name,
            learning_area,
            element
          )
        `)
        .eq("student_id", user.id)
        .order("updated_at", { ascending: false });

      if (error) throw error;

      setProgressData(data || []);

      // Calculate stats
      const totalTopics = data?.length || 0;
      const totalCompletion = data?.reduce((sum, item) => sum + (item.completion_percentage || 0), 0) || 0;
      const averageCompletion = totalTopics > 0 ? Math.round(totalCompletion / totalTopics) : 0;

      const competencyCounts = {
        emergingCount: data?.filter(d => d.current_competency === "emerging").length || 0,
        developingCount: data?.filter(d => d.current_competency === "developing").length || 0,
        securingCount: data?.filter(d => d.current_competency === "securing").length || 0,
        consolidatingCount: data?.filter(d => d.current_competency === "consolidating").length || 0,
        masteringCount: data?.filter(d => d.current_competency === "mastering").length || 0
      };

      setStats({
        totalTopics,
        averageCompletion,
        ...competencyCounts
      });
    } catch (error: any) {
      toast.error("Failed to load progress");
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
            <h2 className="text-3xl font-bold mb-2">Progress Tracking</h2>
            <p className="text-muted-foreground">Monitor your competency development</p>
          </div>

          <div className="grid gap-6 md:grid-cols-3 mb-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium">Topics In Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{stats.totalTopics}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium">Average Completion</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{stats.averageCompletion}%</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium">Competency Distribution</CardTitle>
              </CardHeader>
              <CardContent className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span>Emerging</span>
                  <span className="font-medium">{stats.emergingCount}</span>
                </div>
                <div className="flex justify-between">
                  <span>Developing</span>
                  <span className="font-medium">{stats.developingCount}</span>
                </div>
                <div className="flex justify-between">
                  <span>Securing</span>
                  <span className="font-medium">{stats.securingCount}</span>
                </div>
                <div className="flex justify-between">
                  <span>Consolidating</span>
                  <span className="font-medium">{stats.consolidatingCount}</span>
                </div>
                <div className="flex justify-between">
                  <span>Mastering</span>
                  <span className="font-medium">{stats.masteringCount}</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {loading ? (
            <p className="text-center py-8 text-muted-foreground">Loading progress...</p>
          ) : progressData.length === 0 ? (
            <Card>
              <CardContent className="py-8">
                <p className="text-center text-muted-foreground">No progress data yet. Start learning to track your progress!</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {progressData.map(progress => (
                <Card key={progress.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Target className="w-5 h-5 text-primary" />
                          {progress.topics?.[0]?.topic_name}
                        </CardTitle>
                        <CardDescription className="mt-2">
                          {progress.topics?.[0]?.learning_area} • {progress.topics?.[0]?.element}
                        </CardDescription>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCompetencyColor(progress.current_competency)}`}>
                        {progress.current_competency.charAt(0).toUpperCase() + progress.current_competency.slice(1)}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium">Completion</span>
                        <span className="text-sm text-muted-foreground">{progress.completion_percentage || 0}%</span>
                      </div>
                      <Progress value={progress.completion_percentage || 0} />
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Last updated: {new Date(progress.updated_at).toLocaleDateString()}</span>
                      {progress.last_accessed_at && (
                        <span>Last accessed: {new Date(progress.last_accessed_at).toLocaleDateString()}</span>
                      )}
                    </div>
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

export default StudentProgressPage;
