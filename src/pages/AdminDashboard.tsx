import { AuthGuard } from "@/components/AuthGuard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/external-supabase/client";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Users, BookOpen, BarChart3, LogOut, Shield } from "lucide-react";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success("Logged out successfully");
    navigate("/");
  };

  return (
    <AuthGuard requiredRole="admin">
      <div className="min-h-screen" style={{ background: "var(--gradient-hero)" }}>
        <header className="border-b bg-card/50 backdrop-blur">
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Shield className="w-6 h-6 text-primary" />
              <h1 className="text-xl font-bold">Admin Dashboard</h1>
            </div>
            <Button variant="outline" onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-6 py-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-2">System Administration</h2>
            <p className="text-muted-foreground">Manage users, curriculum, and monitor platform analytics</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-8">
            <Card className="hover:shadow-[var(--shadow-elegant)] transition-shadow cursor-pointer" onClick={() => navigate("/admin/users")}>
              <CardHeader>
                <Users className="w-8 h-8 text-primary mb-2" />
                <CardTitle>User Management</CardTitle>
                <CardDescription>Create, edit, and manage teachers and students</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" variant="outline">Manage Users</Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-[var(--shadow-elegant)] transition-shadow cursor-pointer" onClick={() => navigate("/admin/curriculum")}>
              <CardHeader>
                <BookOpen className="w-8 h-8 text-primary mb-2" />
                <CardTitle>Curriculum Design</CardTitle>
                <CardDescription>Configure learning areas, topics, and competencies</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" variant="outline">Manage Curriculum</Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-[var(--shadow-elegant)] transition-shadow cursor-pointer" onClick={() => navigate("/admin/analytics")}>
              <CardHeader>
                <BarChart3 className="w-8 h-8 text-primary mb-2" />
                <CardTitle>Analytics</CardTitle>
                <CardDescription>View system-wide performance and usage metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" variant="outline">View Analytics</Button>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Quick Stats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="p-4 bg-primary/10 rounded-lg">
                  <div className="text-3xl font-bold text-primary">0</div>
                  <div className="text-sm text-muted-foreground">Total Users</div>
                </div>
                <div className="p-4 bg-accent/10 rounded-lg">
                  <div className="text-3xl font-bold text-accent">0</div>
                  <div className="text-sm text-muted-foreground">Active Topics</div>
                </div>
                <div className="p-4 bg-secondary/50 rounded-lg">
                  <div className="text-3xl font-bold">0</div>
                  <div className="text-sm text-muted-foreground">Assessments</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </AuthGuard>
  );
};

export default AdminDashboard;
