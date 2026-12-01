import { AuthGuard } from "@/components/AuthGuard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/external-supabase/client";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { ArrowLeft, Shield, Users, BookOpen, TrendingUp, Award } from "lucide-react";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";

interface AnalyticsData {
  totalUsers: number;
  totalStudents: number;
  totalTeachers: number;
  totalAdmins: number;
  totalTopics: number;
  totalAssessments: number;
  totalProgress: number;
  topicsByArea: Record<string, number>;
  competencyDistribution: Record<string, number>;
  recentActivity: Array<{
    id: string;
    type: string;
    description: string;
    timestamp: string;
  }>;
}

const AdminAnalytics = () => {
  const navigate = useNavigate();
  const [analytics, setAnalytics] = useState<AnalyticsData>({
    totalUsers: 0,
    totalStudents: 0,
    totalTeachers: 0,
    totalAdmins: 0,
    totalTopics: 0,
    totalAssessments: 0,
    totalProgress: 0,
    topicsByArea: {},
    competencyDistribution: {},
    recentActivity: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const [
        profilesRes,
        rolesRes,
        topicsRes,
        assessmentsRes,
        progressRes
      ] = await Promise.all([
        supabase.from("profiles").select("id", { count: "exact", head: true }),
        supabase.from("user_roles").select("role"),
        supabase.from("topics").select("learning_area"),
        supabase.from("assessments").select("id, assessed_at, competency_level", { count: "exact" }),
        supabase.from("student_progress").select("id, current_competency", { count: "exact" })
      ]);

      if (profilesRes.error) throw profilesRes.error;
      if (rolesRes.error) throw rolesRes.error;
      if (topicsRes.error) throw topicsRes.error;
      if (assessmentsRes.error) throw assessmentsRes.error;
      if (progressRes.error) throw progressRes.error;

      // Count roles
      const roleCounts = {
        student: 0,
        teacher: 0,
        admin: 0
      };
      rolesRes.data?.forEach(r => {
        if (r.role in roleCounts) {
          roleCounts[r.role as keyof typeof roleCounts]++;
        }
      });

      // Count topics by learning area
      const topicsByArea: Record<string, number> = {};
      topicsRes.data?.forEach(t => {
        topicsByArea[t.learning_area] = (topicsByArea[t.learning_area] || 0) + 1;
      });

      // Count competency distribution
      const competencyDistribution: Record<string, number> = {};
      progressRes.data?.forEach(p => {
        competencyDistribution[p.current_competency] = 
          (competencyDistribution[p.current_competency] || 0) + 1;
      });

      // Recent activity from assessments
      const recentActivity = assessmentsRes.data
        ?.slice(0, 5)
        .map(a => ({
          id: a.id,
          type: "assessment",
          description: `New assessment recorded at ${a.competency_level} level`,
          timestamp: a.assessed_at
        })) || [];

      setAnalytics({
        totalUsers: profilesRes.count || 0,
        totalStudents: roleCounts.student,
        totalTeachers: roleCounts.teacher,
        totalAdmins: roleCounts.admin,
        totalTopics: topicsRes.data?.length || 0,
        totalAssessments: assessmentsRes.count || 0,
        totalProgress: progressRes.count || 0,
        topicsByArea,
        competencyDistribution,
        recentActivity
      });
    } catch (error: any) {
      toast.error("Failed to load analytics: " + error.message);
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
    <AuthGuard requiredRole="admin">
      <div className="min-h-screen" style={{ background: "var(--gradient-hero)" }}>
        <header className="border-b bg-card/50 backdrop-blur">
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Shield className="w-6 h-6 text-primary" />
              <h1 className="text-xl font-bold">Analytics Dashboard</h1>
            </div>
            <Button variant="outline" onClick={() => navigate("/admin")}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Button>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-6 py-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-2">System Analytics</h2>
            <p className="text-muted-foreground">Platform-wide metrics and insights</p>
          </div>

          {loading ? (
            <p className="text-center py-12 text-muted-foreground">Loading analytics...</p>
          ) : (
            <>
              {/* Overview Cards */}
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
                <Card>
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-primary" />
                      <CardTitle className="text-base">Total Users</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-primary">{analytics.totalUsers}</div>
                    <div className="text-xs text-muted-foreground mt-2">
                      Students: {analytics.totalStudents} | Teachers: {analytics.totalTeachers} | Admins: {analytics.totalAdmins}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-primary" />
                      <CardTitle className="text-base">Topics</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-primary">{analytics.totalTopics}</div>
                    <div className="text-xs text-muted-foreground mt-2">
                      Across {Object.keys(analytics.topicsByArea).length} learning areas
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-2">
                      <Award className="w-5 h-5 text-primary" />
                      <CardTitle className="text-base">Assessments</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-primary">{analytics.totalAssessments}</div>
                    <div className="text-xs text-muted-foreground mt-2">
                      Total evaluations completed
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-primary" />
                      <CardTitle className="text-base">Progress Records</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-primary">{analytics.totalProgress}</div>
                    <div className="text-xs text-muted-foreground mt-2">
                      Active student progress entries
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid gap-6 lg:grid-cols-2 mb-8">
                {/* Topics by Learning Area */}
                <Card>
                  <CardHeader>
                    <CardTitle>Topics by Learning Area</CardTitle>
                    <CardDescription>Distribution of curriculum topics</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {Object.keys(analytics.topicsByArea).length === 0 ? (
                      <p className="text-center py-8 text-muted-foreground">No topics available</p>
                    ) : (
                      <div className="space-y-4">
                        {Object.entries(analytics.topicsByArea)
                          .sort(([, a], [, b]) => b - a)
                          .map(([area, count]) => (
                            <div key={area} className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span className="font-medium">{area}</span>
                                <span className="text-muted-foreground">{count} topics</span>
                              </div>
                              <div className="w-full bg-secondary rounded-full h-2">
                                <div 
                                  className="bg-primary h-2 rounded-full transition-all" 
                                  style={{ 
                                    width: `${(count / Math.max(...Object.values(analytics.topicsByArea))) * 100}%` 
                                  }}
                                />
                              </div>
                            </div>
                          ))}
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Competency Distribution */}
                <Card>
                  <CardHeader>
                    <CardTitle>Competency Level Distribution</CardTitle>
                    <CardDescription>Current student competency levels</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {Object.keys(analytics.competencyDistribution).length === 0 ? (
                      <p className="text-center py-8 text-muted-foreground">No progress data available</p>
                    ) : (
                      <div className="space-y-3">
                        {Object.entries(analytics.competencyDistribution)
                          .sort(([, a], [, b]) => b - a)
                          .map(([level, count]) => (
                            <div key={level} className="flex items-center justify-between p-3 border rounded-lg">
                              <div className="flex items-center gap-3">
                                <Badge className={getCompetencyColor(level)}>
                                  {level}
                                </Badge>
                                <span className="text-sm font-medium capitalize">{level}</span>
                              </div>
                              <span className="text-2xl font-bold text-primary">{count}</span>
                            </div>
                          ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                  <CardDescription>Latest platform activities</CardDescription>
                </CardHeader>
                <CardContent>
                  {analytics.recentActivity.length === 0 ? (
                    <p className="text-center py-8 text-muted-foreground">No recent activity</p>
                  ) : (
                    <div className="space-y-3">
                      {analytics.recentActivity.map((activity) => (
                        <div key={activity.id} className="flex items-start gap-3 p-3 border rounded-lg">
                          <Award className="w-5 h-5 text-primary mt-0.5" />
                          <div className="flex-1">
                            <p className="text-sm font-medium">{activity.description}</p>
                            <p className="text-xs text-muted-foreground mt-1">
                              {new Date(activity.timestamp).toLocaleString()}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </>
          )}
        </main>
      </div>
    </AuthGuard>
  );
};

export default AdminAnalytics;
