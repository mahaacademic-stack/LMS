import { useState, useEffect } from "react";
import { AuthGuard } from "@/components/AuthGuard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/external-supabase/client";
import { toast } from "sonner";
import { ArrowLeft, ClipboardCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Slider } from "@/components/ui/slider";
import { z } from "zod";

const assessmentSchema = z.object({
  feedback: z.string().max(2000, "Feedback must be 2000 characters or less").optional(),
  rating: z.number().int().min(0).max(10),
  student_id: z.string().uuid("Invalid student ID"),
  topic_id: z.string().uuid("Invalid topic ID"),
  competency_level: z.enum(["emerging", "developing", "securing", "consolidating", "mastering"])
});

interface Student {
  id: string;
  full_name: string;
  email: string;
}

interface Topic {
  id: string;
  topic_name: string;
  learning_area: string;
}

const AssessStudents = () => {
  const navigate = useNavigate();
  const [students, setStudents] = useState<Student[]>([]);
  const [topics, setTopics] = useState<Topic[]>([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    student_id: "",
    topic_id: "",
    competency_level: "emerging" as "emerging" | "developing" | "securing" | "consolidating" | "mastering",
    rating: 5,
    feedback: "",
  });

  useEffect(() => {
    fetchStudentsAndTopics();
  }, []);

  const fetchStudentsAndTopics = async () => {
    try {
      const [studentsResponse, topicsResponse] = await Promise.all([
        supabase.from("profiles").select("id, full_name, email").eq("role", "student"),
        supabase.from("topics").select("id, topic_name, learning_area").order("learning_area"),
      ]);

      if (studentsResponse.error) throw studentsResponse.error;
      if (topicsResponse.error) throw topicsResponse.error;

      setStudents(studentsResponse.data || []);
      setTopics(topicsResponse.data || []);
    } catch (error: any) {
      toast.error("Failed to fetch data: " + error.message);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Validate input
      const validationResult = assessmentSchema.safeParse(formData);
      if (!validationResult.success) {
        toast.error(validationResult.error.errors[0].message);
        setLoading(false);
        return;
      }

      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      const { error } = await supabase.from("assessments").insert([
        {
          student_id: formData.student_id,
          topic_id: formData.topic_id,
          teacher_id: user.id,
          competency_level: formData.competency_level,
          rating: formData.rating,
          feedback: formData.feedback || null,
        },
      ]);

      if (error) throw error;

      // Update student progress
      const { error: progressError } = await supabase
        .from("student_progress")
        .upsert([
          {
            student_id: formData.student_id,
            topic_id: formData.topic_id,
            current_competency: formData.competency_level,
            last_accessed_at: new Date().toISOString(),
          },
        ]);

      if (progressError) throw progressError;

      toast.success("Assessment submitted successfully");
      setFormData({
        student_id: "",
        topic_id: "",
        competency_level: "emerging",
        rating: 5,
        feedback: "",
      });
    } catch (error: any) {
      toast.error("Failed to submit assessment: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthGuard requiredRole="teacher">
      <div className="min-h-screen" style={{ background: "var(--gradient-hero)" }}>
        <header className="border-b bg-card/50 backdrop-blur">
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => navigate("/teacher")}>
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <h1 className="text-xl font-bold">Assess Students</h1>
            </div>
          </div>
        </header>

        <main className="max-w-3xl mx-auto px-6 py-8">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <ClipboardCheck className="w-6 h-6 text-primary" />
                <CardTitle>Student Assessment Form</CardTitle>
              </div>
              <CardDescription>Rate student competency and provide feedback</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="student">Select Student *</Label>
                  <Select
                    value={formData.student_id}
                    onValueChange={(value) => setFormData({ ...formData, student_id: value })}
                    required
                  >
                    <SelectTrigger id="student">
                      <SelectValue placeholder="Choose a student" />
                    </SelectTrigger>
                    <SelectContent>
                      {students.map((student) => (
                        <SelectItem key={student.id} value={student.id}>
                          {student.full_name} ({student.email})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="topic">Select Topic *</Label>
                  <Select
                    value={formData.topic_id}
                    onValueChange={(value) => setFormData({ ...formData, topic_id: value })}
                    required
                  >
                    <SelectTrigger id="topic">
                      <SelectValue placeholder="Choose a topic" />
                    </SelectTrigger>
                    <SelectContent>
                      {topics.map((topic) => (
                        <SelectItem key={topic.id} value={topic.id}>
                          {topic.learning_area} - {topic.topic_name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="competency">Competency Level *</Label>
                  <Select
                    value={formData.competency_level}
                    onValueChange={(value: any) => setFormData({ ...formData, competency_level: value })}
                    required
                  >
                    <SelectTrigger id="competency">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="emerging">Emerging</SelectItem>
                      <SelectItem value="developing">Developing</SelectItem>
                      <SelectItem value="securing">Securing</SelectItem>
                      <SelectItem value="consolidating">Consolidating</SelectItem>
                      <SelectItem value="mastering">Mastering</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="rating">Rating (0-10) *</Label>
                  <div className="flex items-center gap-4">
                    <Slider
                      id="rating"
                      min={0}
                      max={10}
                      step={1}
                      value={[formData.rating]}
                      onValueChange={(value) => setFormData({ ...formData, rating: value[0] })}
                      className="flex-1"
                    />
                    <span className="font-bold text-2xl min-w-[3ch] text-center">{formData.rating}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="feedback">Feedback</Label>
                  <Textarea
                    id="feedback"
                    value={formData.feedback}
                    onChange={(e) => setFormData({ ...formData, feedback: e.target.value })}
                    rows={4}
                    maxLength={2000}
                    placeholder="Provide detailed feedback on the student's performance..."
                  />
                  <p className="text-xs text-muted-foreground">{formData.feedback.length}/2000 characters</p>
                </div>

                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? "Submitting..." : "Submit Assessment"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </main>
      </div>
    </AuthGuard>
  );
};

export default AssessStudents;
