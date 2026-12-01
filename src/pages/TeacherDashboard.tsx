import { AuthGuard } from "@/components/AuthGuard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/external-supabase/client";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Users, ClipboardCheck, TrendingUp, LogOut, GraduationCap, Route } from "lucide-react";
import { SequentialFlowDiagram } from "@/components/SequentialFlowDiagram";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

const TeacherDashboard = () => {
  const navigate = useNavigate();
  const [showDiagram, setShowDiagram] = useState(false);

  const { data: topics = [] } = useQuery({
    queryKey: ['topics'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('topics')
        .select('*')
        .order('competency_level')
        .limit(10);
      
      if (error) throw error;
      return data || [];
    },
  });

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success("Logged out successfully");
    navigate("/");
  };

  return (
    <AuthGuard requiredRole="teacher">
      <div className="min-h-screen" style={{ background: "var(--gradient-hero)" }}>
        <header className="border-b bg-card/50 backdrop-blur">
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-primary" />
              <h1 className="text-xl font-bold">Teacher Dashboard</h1>
            </div>
            <Button variant="outline" onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-6 py-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-2">Teaching Center</h2>
            <p className="text-muted-foreground">Manage your classes and track student progress</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-8">
            <Card className="hover:shadow-[var(--shadow-elegant)] transition-shadow cursor-pointer" onClick={() => navigate("/teacher/journey-builder")}>
              <CardHeader>
                <Route className="w-8 h-8 text-primary mb-2" />
                <CardTitle>Journey Builder</CardTitle>
                <CardDescription>Create custom learning paths</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" variant="outline">Build Journey</Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-[var(--shadow-elegant)] transition-shadow cursor-pointer" onClick={() => navigate("/teacher/assess")}>
              <CardHeader>
                <ClipboardCheck className="w-8 h-8 text-primary mb-2" />
                <CardTitle>Student Assessment</CardTitle>
                <CardDescription>Rate student competencies and provide feedback</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" variant="outline">Assess Students</Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-[var(--shadow-elegant)] transition-shadow cursor-pointer" onClick={() => navigate("/teacher/reports")}>
              <CardHeader>
                <TrendingUp className="w-8 h-8 text-primary mb-2" />
                <CardTitle>Progress Reports</CardTitle>
                <CardDescription>Generate detailed student performance reports</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" variant="outline">View Reports</Button>
              </CardContent>
            </Card>
          </div>

          <Card className="mb-6">
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Curriculum Journey Snake Diagram</CardTitle>
                  <CardDescription>Visual representation of how topics build upon each other</CardDescription>
                </div>
                <Button 
                  onClick={() => setShowDiagram(!showDiagram)}
                  variant="outline"
                >
                  {showDiagram ? "Hide" : "Show"} Snake Diagram
                </Button>
              </div>
            </CardHeader>
            {showDiagram && (
              <CardContent>
                <SequentialFlowDiagram topics={topics} />
              </CardContent>
            )}
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-center py-8">No recent activity to display</p>
            </CardContent>
          </Card>
        </main>
      </div>
    </AuthGuard>
  );
};

export default TeacherDashboard;
