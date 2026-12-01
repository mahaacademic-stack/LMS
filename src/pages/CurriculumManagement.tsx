import { useState, useEffect } from "react";
import { AuthGuard } from "@/components/AuthGuard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { supabase } from "@/integrations/external-supabase/client";
import { toast } from "sonner";
import { BookOpen, Edit, Trash2, ArrowLeft, Network, CheckCircle2, Loader2, Eye } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { CurriculumDiagram } from "@/components/CurriculumDiagram";
import { z } from "zod";

const topicSchema = z.object({
  topic_name: z.string().min(1, "Topic name is required").max(200, "Topic name must be 200 characters or less"),
  learning_area: z.string().min(1, "Learning area is required").max(200, "Learning area must be 200 characters or less"),
  element: z.string().min(1, "Element is required").max(200, "Element must be 200 characters or less"),
  learning_objectives: z.string().max(5000, "Learning objectives must be 5000 characters or less").optional(),
  resources_link: z.string().url("Invalid URL").optional().or(z.literal("")),
  sub_topics: z.string().max(10000, "Sub-topics must be 10000 characters or less").optional(),
  cybok_area: z.string().max(200, "CyBOK area must be 200 characters or less").optional(),
  progression_step: z.string().max(200, "Progression step must be 200 characters or less").optional()
});

interface Topic {
  id: string;
  topic_name: string;
  learning_area: string;
  element: string;
  cybok_area: string | null;
  progression_step: string | null;
  learning_objectives: string | null;
  resources_link: string | null;
  competency_level: string;
  sub_topics: any;
}

const CurriculumManagement = () => {
  const navigate = useNavigate();
  const [topics, setTopics] = useState<Topic[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [viewingTopic, setViewingTopic] = useState<Topic | null>(null);
  const [showDiagram, setShowDiagram] = useState(false);
  const [editingTopic, setEditingTopic] = useState<Topic | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    topic_name: "",
    learning_area: "",
    element: "",
    cybok_area: "",
    progression_step: "",
    learning_objectives: "",
    resources_link: "",
    competency_level: "emerging" as "emerging" | "developing" | "securing" | "consolidating" | "mastering",
    sub_topics: "",
  });

  useEffect(() => {
    fetchTopics();
  }, []);

  const fetchTopics = async () => {
    try {
      const { data, error } = await supabase
        .from("topics")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setTopics(data || []);
    } catch (error: any) {
      toast.error("Failed to fetch topics: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    
    try {
      const validationResult = topicSchema.safeParse(formData);
      if (!validationResult.success) {
        toast.error(validationResult.error.errors[0].message);
        setIsSaving(false);
        return;
      }

      const subTopicsArray = formData.sub_topics
        .split("\n")
        .filter(s => s.trim())
        .map(s => s.trim());

      const topicData = {
        topic_name: formData.topic_name.trim(),
        learning_area: formData.learning_area.trim(),
        element: formData.element.trim(),
        cybok_area: formData.cybok_area?.trim() || null,
        progression_step: formData.progression_step?.trim() || null,
        learning_objectives: formData.learning_objectives?.trim() || null,
        resources_link: formData.resources_link?.trim() || null,
        competency_level: formData.competency_level,
        sub_topics: subTopicsArray.length > 0 ? subTopicsArray : [],
      };

      if (editingTopic) {
        const { data, error } = await supabase
          .from("topics")
          .update(topicData)
          .eq("id", editingTopic.id)
          .select();

        if (error) {
          console.error("Update error:", error);
          throw error;
        }
        console.log("Updated topic:", data);
        toast.success("Topic updated successfully!");
      } else {
        const { data, error } = await supabase
          .from("topics")
          .insert([topicData])
          .select();

        if (error) {
          console.error("Insert error:", error);
          throw error;
        }
        console.log("Created topic:", data);
        toast.success("Topic created successfully!");
      }

      setDialogOpen(false);
      resetForm();
      await fetchTopics();
    } catch (error: any) {
      console.error("Save error:", error);
      toast.error(error.message || "Failed to save topic");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteTopic = async (topicId: string) => {
    if (!confirm("Are you sure you want to delete this topic?")) return;

    try {
      const { error } = await supabase
        .from("topics")
        .delete()
        .eq("id", topicId);

      if (error) throw error;
      toast.success("Topic deleted successfully");
      fetchTopics();
    } catch (error: any) {
      toast.error("Failed to delete topic: " + error.message);
    }
  };

  const openEditDialog = (topic: Topic) => {
    setEditingTopic(topic);
    setFormData({
      topic_name: topic.topic_name,
      learning_area: topic.learning_area,
      element: topic.element,
      cybok_area: topic.cybok_area || "",
      progression_step: topic.progression_step || "",
      learning_objectives: topic.learning_objectives || "",
      resources_link: topic.resources_link || "",
      competency_level: topic.competency_level as any,
      sub_topics: Array.isArray(topic.sub_topics) ? topic.sub_topics.join("\n") : "",
    });
    setDialogOpen(true);
  };

  const resetForm = () => {
    setEditingTopic(null);
    setIsSaving(false);
    setFormData({
      topic_name: "",
      learning_area: "",
      element: "",
      cybok_area: "",
      progression_step: "",
      learning_objectives: "",
      resources_link: "",
      competency_level: "emerging",
      sub_topics: "",
    });
  };

  const openCreateDialog = () => {
    resetForm();
    setDialogOpen(true);
  };

  const openViewDialog = (topic: Topic) => {
    setViewingTopic(topic);
    setViewDialogOpen(true);
  };

  return (
    <AuthGuard requiredRole="admin">
      <div className="min-h-screen" style={{ background: "var(--gradient-hero)" }}>
        <header className="border-b bg-card/50 backdrop-blur">
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => navigate("/admin")}>
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <h1 className="text-xl font-bold">Curriculum Management</h1>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setShowDiagram(!showDiagram)}>
                <Network className="mr-2 h-4 w-4" />
                {showDiagram ? "Hide" : "Show"} Diagram
              </Button>
              <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogTrigger asChild>
                  <Button onClick={openCreateDialog}>
                    <BookOpen className="mr-2 h-4 w-4" />
                    Add Topic
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>{editingTopic ? "Edit Topic" : "Create New Topic"}</DialogTitle>
                    <DialogDescription>
                      {editingTopic ? "Update topic information" : "Add a new topic to the curriculum"}
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="topic_name">Topic Name *</Label>
                        <Input
                          id="topic_name"
                          value={formData.topic_name}
                          onChange={(e) => setFormData({ ...formData, topic_name: e.target.value })}
                          maxLength={200}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="learning_area">Learning Area *</Label>
                        <Input
                          id="learning_area"
                          value={formData.learning_area}
                          onChange={(e) => setFormData({ ...formData, learning_area: e.target.value })}
                          maxLength={200}
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="element">Element *</Label>
                        <Input
                          id="element"
                          value={formData.element}
                          onChange={(e) => setFormData({ ...formData, element: e.target.value })}
                          maxLength={200}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="competency_level">Competency Level *</Label>
                        <Select
                          value={formData.competency_level}
                          onValueChange={(value: any) => setFormData({ ...formData, competency_level: value })}
                        >
                          <SelectTrigger className="bg-background">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-background z-50">
                        <SelectItem value="emerging">Emerging</SelectItem>
                        <SelectItem value="developing">Developing</SelectItem>
                        <SelectItem value="securing">Securing</SelectItem>
                        <SelectItem value="consolidating">Consolidating</SelectItem>
                        <SelectItem value="mastering">Mastering</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="cybok_area">Map to CyBOK</Label>
                        <Input
                          id="cybok_area"
                          value={formData.cybok_area}
                          onChange={(e) => setFormData({ ...formData, cybok_area: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="progression_step">Progression Steps</Label>
                        <Select
                          value={formData.progression_step || "none"}
                          onValueChange={(value) => setFormData({ ...formData, progression_step: value === "none" ? "" : value })}
                        >
                          <SelectTrigger className="bg-background">
                            <SelectValue placeholder="Select progression step" />
                          </SelectTrigger>
                          <SelectContent className="bg-background z-50">
                            <SelectItem value="none">None</SelectItem>
                            <SelectItem value="PS1">PS1</SelectItem>
                            <SelectItem value="PS2">PS2</SelectItem>
                            <SelectItem value="PS3">PS3</SelectItem>
                            <SelectItem value="PS4">PS4</SelectItem>
                            <SelectItem value="PS5">PS5</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="learning_objectives">Learning Objectives</Label>
                      <Textarea
                        id="learning_objectives"
                        value={formData.learning_objectives}
                        onChange={(e) => setFormData({ ...formData, learning_objectives: e.target.value })}
                        rows={8}
                        maxLength={5000}
                        className="resize-y min-h-[120px]"
                      />
                      <p className="text-xs text-muted-foreground">{formData.learning_objectives.length}/5000 characters</p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="sub_topics">Sub-topics (one per line)</Label>
                      <Textarea
                        id="sub_topics"
                        value={formData.sub_topics}
                        onChange={(e) => setFormData({ ...formData, sub_topics: e.target.value })}
                        rows={8}
                        maxLength={10000}
                        className="resize-y min-h-[120px]"
                        placeholder="Enter each sub-topic on a new line"
                      />
                      <p className="text-xs text-muted-foreground">{formData.sub_topics.length}/10000 characters</p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="resources_link">Resources Link</Label>
                      <Input
                        id="resources_link"
                        type="url"
                        value={formData.resources_link}
                        onChange={(e) => setFormData({ ...formData, resources_link: e.target.value })}
                      />
                    </div>

                    <Button type="submit" className="w-full" disabled={isSaving}>
                      {isSaving ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Saving...
                        </>
                      ) : (
                        <>{editingTopic ? "Update Topic" : "Create Topic"}</>
                      )}
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-6 py-8">
          {showDiagram && (
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Curriculum Diagram</CardTitle>
                <CardDescription>Visual representation of learning areas and topics</CardDescription>
              </CardHeader>
              <CardContent>
                <CurriculumDiagram topics={topics} />
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle>All Topics</CardTitle>
              <CardDescription>Manage learning areas, topics, and curriculum structure</CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <p className="text-center py-8 text-muted-foreground">Loading topics...</p>
              ) : topics.length === 0 ? (
                <p className="text-center py-8 text-muted-foreground">No topics found</p>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Topic</TableHead>
                      <TableHead>Learning Area</TableHead>
                      <TableHead>Element</TableHead>
                      <TableHead>Competency</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {topics.map((topic) => (
                      <TableRow key={topic.id}>
                        <TableCell className="font-medium">{topic.topic_name}</TableCell>
                        <TableCell>{topic.learning_area}</TableCell>
                        <TableCell>{topic.element}</TableCell>
                        <TableCell>
                          <span className="capitalize">{topic.competency_level}</span>
                        </TableCell>
                        <TableCell className="text-right space-x-2">
                          <Button variant="ghost" size="icon" onClick={() => openViewDialog(topic)} title="View Details">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => openEditDialog(topic)} title="Edit">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => handleDeleteTopic(topic.id)} title="Delete">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>

          {/* View Topic Dialog */}
          <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Topic Details</DialogTitle>
                <DialogDescription>View all information about this topic</DialogDescription>
              </DialogHeader>
              {viewingTopic && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-muted-foreground text-sm">Topic Name</Label>
                      <p className="font-medium">{viewingTopic.topic_name}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground text-sm">Learning Area</Label>
                      <p className="font-medium">{viewingTopic.learning_area}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-muted-foreground text-sm">Element</Label>
                      <p className="font-medium">{viewingTopic.element}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground text-sm">Competency Level</Label>
                      <p className="font-medium capitalize">{viewingTopic.competency_level}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-muted-foreground text-sm">CyBOK Area</Label>
                      <p className="font-medium">{viewingTopic.cybok_area || "Not specified"}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground text-sm">Progression Step</Label>
                      <p className="font-medium">{viewingTopic.progression_step || "Not specified"}</p>
                    </div>
                  </div>

                  <div>
                    <Label className="text-muted-foreground text-sm">Learning Objectives</Label>
                    <p className="font-medium whitespace-pre-wrap">{viewingTopic.learning_objectives || "Not specified"}</p>
                  </div>

                  <div>
                    <Label className="text-muted-foreground text-sm">Sub-topics</Label>
                    {Array.isArray(viewingTopic.sub_topics) && viewingTopic.sub_topics.length > 0 ? (
                      <ul className="list-disc list-inside space-y-1">
                        {viewingTopic.sub_topics.map((sub: string, idx: number) => (
                          <li key={idx} className="font-medium">{sub}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="font-medium">No sub-topics</p>
                    )}
                  </div>

                  <div>
                    <Label className="text-muted-foreground text-sm">Resources Link</Label>
                    {viewingTopic.resources_link ? (
                      <a href={viewingTopic.resources_link} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline block">
                        {viewingTopic.resources_link}
                      </a>
                    ) : (
                      <p className="font-medium">No resources link</p>
                    )}
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>
        </main>
      </div>
    </AuthGuard>
  );
};

export default CurriculumManagement;
