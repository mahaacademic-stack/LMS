import { AuthGuard } from "@/components/AuthGuard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/external-supabase/client";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useState, useEffect } from "react";
import { BookOpen, Award, TrendingUp, LogOut, User } from "lucide-react";

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [progressData, setProgressData] = useState<any>(null);

  useEffect(() => {
    fetchProgressData();
  }, []);

  const fetchProgressData = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) return;

      const { data, error } = await supabase
        .from("student_progress")
        .select("completion_percentage")
        .eq("student_id", user.id);

      if (error) throw error;

      const totalCompletion = data?.reduce((sum, item) => sum + (item.completion_percentage || 0), 0) || 0;
      const averageCompletion = data && data.length > 0 ? Math.round(totalCompletion / data.length) : 0;

      setProgressData({ averageCompletion, totalTopics: data?.length || 0 });
    } catch (error: any) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success("Logged out successfully");
    navigate("/");
  };

  return (
    <AuthGuard requiredRole="student">
      <div className="min-h-screen" style={{ background: "var(--gradient-hero)" }}>
        <header className="border-b bg-card/50 backdrop-blur">
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <User className="w-6 h-6 text-primary" />
              <h1 className="text-xl font-bold">Student Dashboard</h1>
            </div>
            <Button variant="outline" onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-6 py-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-2">My Learning Journey</h2>
            <p className="text-muted-foreground">Track your progress and access learning materials</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-8">
            <Card className="hover:shadow-[var(--shadow-elegant)] transition-shadow cursor-pointer" onClick={() => navigate("/student/materials")}>
              <CardHeader>
                <BookOpen className="w-8 h-8 text-primary mb-2" />
                <CardTitle>Learning Materials</CardTitle>
                <CardDescription>Access topics and resources for your studies</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" variant="outline">Browse Topics</Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-[var(--shadow-elegant)] transition-shadow cursor-pointer" onClick={() => navigate("/student/assessments")}>
              <CardHeader>
                <Award className="w-8 h-8 text-primary mb-2" />
                <CardTitle>My Assessments</CardTitle>
                <CardDescription>View your assessment results and feedback</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" variant="outline">View Assessments</Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-[var(--shadow-elegant)] transition-shadow cursor-pointer" onClick={() => navigate("/student/progress")}>
              <CardHeader>
                <TrendingUp className="w-8 h-8 text-primary mb-2" />
                <CardTitle>Progress Tracking</CardTitle>
                <CardDescription>Monitor your competency development</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" variant="outline">View Progress</Button>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Competency Overview</CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <p className="text-center py-4 text-muted-foreground">Loading...</p>
              ) : (
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">Overall Progress</span>
                      <span className="text-sm text-muted-foreground">{progressData?.averageCompletion || 0}%</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div className="bg-primary h-2 rounded-full" style={{ width: `${progressData?.averageCompletion || 0}%` }}></div>
                    </div>
                  </div>
                  <p className="text-muted-foreground text-sm">
                    {progressData?.totalTopics > 0 
                      ? `You are working on ${progressData.totalTopics} topic${progressData.totalTopics > 1 ? 's' : ''}`
                      : "Start your learning journey to see your progress"}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </main>
      </div>
    </AuthGuard>
  );
};

export default StudentDashboard;
