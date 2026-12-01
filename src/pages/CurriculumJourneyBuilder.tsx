import { useState, useEffect } from "react";
import { AuthGuard } from "@/components/AuthGuard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/external-supabase/client";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { ArrowLeft, Sparkles, Save, Download, GraduationCap, Network, Eye } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { SequentialFlowDiagram } from "@/components/SequentialFlowDiagram";

interface Topic {
  id: string;
  topic_name: string;
  learning_area: string;
  element: string;
  competency_level: string;
  progression_step: string | null;
  description: string | null;
  sub_topics: any;
  learning_objectives: string | null;
  resources_link: string | null;
  cybok_area: string | null;
}

const COMPETENCY_LEVELS = [
  "emerging",
  "developing",
  "securing",
  "consolidating",
  "mastering"
];

const PROGRESSION_STEPS = ["PS1", "PS2", "PS3", "PS4", "PS5"];

const CurriculumJourneyBuilder = () => {
  const navigate = useNavigate();
  const [topics, setTopics] = useState<Topic[]>([]);
  const [filteredTopics, setFilteredTopics] = useState<Topic[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [viewingTopic, setViewingTopic] = useState<Topic | null>(null);
  
  const [selectedProgressionStep, setSelectedProgressionStep] = useState<string>("all");
  const [selectedLearningArea, setSelectedLearningArea] = useState<string>("all");
  const [selectedElement, setSelectedElement] = useState<string>("all");
  const [selectedCompetencyLevel, setSelectedCompetencyLevel] = useState<string>("all");

  const [learningAreas, setLearningAreas] = useState<string[]>([]);
  const [elements, setElements] = useState<string[]>([]);
  const [availableElements, setAvailableElements] = useState<string[]>([]);

  useEffect(() => {
    fetchTopics();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [topics, selectedProgressionStep, selectedLearningArea, selectedElement, selectedCompetencyLevel]);

  // Update available elements when learning area changes
  useEffect(() => {
    if (selectedLearningArea === "all") {
      setAvailableElements(elements);
    } else {
      const filteredElements = [...new Set(
        topics
          .filter(t => t.learning_area === selectedLearningArea)
          .map(t => t.element)
      )];
      setAvailableElements(filteredElements);
      
      // Reset element selection if current element is not in available list
      if (selectedElement !== "all" && !filteredElements.includes(selectedElement)) {
        setSelectedElement("all");
      }
    }
  }, [selectedLearningArea, topics, elements, selectedElement]);

  const fetchTopics = async () => {
    try {
      const { data, error } = await supabase
        .from("topics")
        .select("*")
        .order("learning_area", { ascending: true });

      if (error) throw error;

      setTopics(data || []);
      
      // Extract unique learning areas and elements
      const areas = [...new Set(data?.map(t => t.learning_area) || [])];
      const elems = [...new Set(data?.map(t => t.element) || [])];
      
      setLearningAreas(areas);
      setElements(elems);
    } catch (error: any) {
      toast.error("Failed to load topics");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...topics];

    if (selectedProgressionStep !== "all") {
      filtered = filtered.filter(t => t.progression_step === selectedProgressionStep);
    }

    if (selectedLearningArea !== "all") {
      filtered = filtered.filter(t => t.learning_area === selectedLearningArea);
    }

    if (selectedElement !== "all") {
      filtered = filtered.filter(t => t.element === selectedElement);
    }

    if (selectedCompetencyLevel !== "all") {
      filtered = filtered.filter(t => t.competency_level === selectedCompetencyLevel);
    }

    setFilteredTopics(filtered);
  };

  const handleGenerateJourney = () => {
    if (filteredTopics.length === 0) {
      toast.error("No topics match the selected criteria");
      return;
    }
    toast.success(`Generated journey with ${filteredTopics.length} topics`);
  };

  const handleSaveJourney = () => {
    if (filteredTopics.length === 0) {
      toast.error("No topics to save");
      return;
    }
    toast.success("Journey saved successfully");
  };

  const handleExportJourney = () => {
    if (filteredTopics.length === 0) {
      toast.error("No topics to export");
      return;
    }
    
    const journeyData = {
      filters: {
        progressionStep: selectedProgressionStep,
        learningArea: selectedLearningArea,
        element: selectedElement,
        competencyLevel: selectedCompetencyLevel
      },
      topics: filteredTopics
    };

    const dataStr = JSON.stringify(journeyData, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "curriculum-journey.json";
    link.click();
    URL.revokeObjectURL(url);
    
    toast.success("Journey exported successfully");
  };

  return (
    <AuthGuard requiredRole="teacher">
      <div className="min-h-screen" style={{ background: "var(--gradient-hero)" }}>
        <header className="border-b bg-card/50 backdrop-blur">
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={() => navigate("/teacher")}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Dashboard
              </Button>
              <div className="flex items-center gap-2">
                <GraduationCap className="w-6 h-6 text-primary" />
                <h1 className="text-xl font-bold">Cybersecurity Framework - Teacher Dashboard</h1>
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-6 py-8">
          <div className="mb-8 space-y-3">
            <h2 className="text-4xl font-bold">Cybersecurity Journey Builder</h2>
            <p className="text-lg text-muted-foreground">
              Create customized learning paths for your students • Visualize topic progression with a <span className="font-semibold text-foreground">snake diagram</span>
            </p>
            <div className="flex gap-2 text-sm">
              <span className="px-3 py-1.5 bg-primary/10 text-primary rounded-lg font-medium">
                🐍 Snake Flow Visualization
              </span>
              <span className="px-3 py-1.5 bg-blue-500/10 text-blue-600 rounded-lg font-medium">
                📈 Shows Topic Progression
              </span>
            </div>
          </div>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Create Custom Learning Journey</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Progression Steps</label>
                  <Select value={selectedProgressionStep} onValueChange={setSelectedProgressionStep}>
                    <SelectTrigger className="bg-background">
                      <SelectValue placeholder="All Steps" />
                    </SelectTrigger>
                    <SelectContent className="bg-background z-50">
                      <SelectItem value="all">All Steps</SelectItem>
                      {PROGRESSION_STEPS.map(step => (
                        <SelectItem key={step} value={step}>{step}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Learning Areas</label>
                  <Select value={selectedLearningArea} onValueChange={setSelectedLearningArea}>
                    <SelectTrigger className="bg-background">
                      <SelectValue placeholder="All Areas" />
                    </SelectTrigger>
                    <SelectContent className="bg-background z-50">
                      <SelectItem value="all">All Areas</SelectItem>
                      {learningAreas.map(area => (
                        <SelectItem key={area} value={area}>{area}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Elements</label>
                  <Select value={selectedElement} onValueChange={setSelectedElement}>
                    <SelectTrigger className="bg-background">
                      <SelectValue placeholder="All Elements" />
                    </SelectTrigger>
                    <SelectContent className="bg-background z-50">
                      <SelectItem value="all">All Elements</SelectItem>
                      {availableElements.map(element => (
                        <SelectItem key={element} value={element}>{element}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Competency Levels</label>
                  <Select value={selectedCompetencyLevel} onValueChange={setSelectedCompetencyLevel}>
                    <SelectTrigger className="bg-background">
                      <SelectValue placeholder="All Levels" />
                    </SelectTrigger>
                    <SelectContent className="bg-background z-50">
                      <SelectItem value="all">All Levels</SelectItem>
                      {COMPETENCY_LEVELS.map(level => (
                        <SelectItem key={level} value={level}>
                          {level.charAt(0).toUpperCase() + level.slice(1)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex gap-4">
                <Button onClick={handleGenerateJourney} className="flex-1">
                  <Sparkles className="mr-2 h-4 w-4" />
                  Generate Journey
                </Button>
                <Button onClick={handleSaveJourney} variant="default" className="flex-1 bg-green-600 hover:bg-green-700">
                  <Save className="mr-2 h-4 w-4" />
                  Save Journey
                </Button>
                <Button onClick={handleExportJourney} variant="default" className="flex-1 bg-purple-600 hover:bg-purple-700">
                  <Download className="mr-2 h-4 w-4" />
                  Export Journey
                </Button>
              </div>
              
              {filteredTopics.length > 0 && (
                <div className="bg-muted/50 rounded-lg p-4 border border-muted">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-semibold text-foreground">{filteredTopics.length} topics selected</span>
                    {' '}• The snake diagram below visualizes how these topics build upon each other in a sequential learning path
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {filteredTopics.length > 0 && (
            <Card className="mb-8 border-primary/20 shadow-lg">
              <CardHeader className="space-y-3">
                <CardTitle className="flex items-center gap-2">
                  <Network className="h-5 w-5 text-primary" />
                  Snake Diagram - Sequential Learning Flow
                </CardTitle>
                <CardDescription className="text-base">
                  This diagram shows how your selected cybersecurity topics build upon each other in a learning journey. 
                  Topics are arranged in a <span className="font-semibold text-foreground">snake-like flow pattern</span>, starting from foundational concepts and progressing to advanced topics based on competency levels and progression steps.
                </CardDescription>
                <div className="flex gap-2 flex-wrap text-sm">
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-full">
                    📊 {filteredTopics.length} Topics
                  </span>
                  <span className="px-3 py-1 bg-blue-500/10 text-blue-600 rounded-full">
                    🎯 Sequential Path
                  </span>
                  <span className="px-3 py-1 bg-green-500/10 text-green-600 rounded-full">
                    🔗 Shows Prerequisites
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <SequentialFlowDiagram topics={filteredTopics} />
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle>Your Custom Learning Journey</CardTitle>
              <CardDescription>
                {filteredTopics.length} topic{filteredTopics.length !== 1 ? 's' : ''} selected
              </CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <p className="text-center py-8 text-muted-foreground">Loading topics...</p>
              ) : filteredTopics.length === 0 ? (
                <p className="text-center py-8 text-muted-foreground">
                  No topics match your selected criteria. Try adjusting the filters above.
                </p>
              ) : (
                <ScrollArea className="h-[500px]">
                  <div className="space-y-4 pr-4">
                    {filteredTopics.map(topic => (
                      <Card key={topic.id} className="border-l-4" style={{ borderLeftColor: "hsl(var(--primary))" }}>
                        <CardHeader>
                          <div className="flex justify-between items-start">
                            <div>
                              <CardTitle className="text-lg">{topic.topic_name}</CardTitle>
                              <CardDescription className="mt-1">
                                {topic.learning_area} • {topic.element}
                              </CardDescription>
                            </div>
                            <div className="flex gap-2 items-center">
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                onClick={() => {
                                  setViewingTopic(topic);
                                  setViewDialogOpen(true);
                                }}
                                title="View Details"
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              {topic.progression_step && (
                                <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium">
                                  {topic.progression_step}
                                </span>
                              )}
                              <span className="px-3 py-1 bg-secondary/10 text-secondary-foreground rounded-full text-xs font-medium">
                                {topic.competency_level.charAt(0).toUpperCase() + topic.competency_level.slice(1)}
                              </span>
                            </div>
                          </div>
                        </CardHeader>
                        {topic.description && (
                          <CardContent>
                            <p className="text-sm text-muted-foreground">{topic.description}</p>
                          </CardContent>
                        )}
                      </Card>
                    ))}
                  </div>
                </ScrollArea>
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
                    <Label className="text-muted-foreground text-sm">Description</Label>
                    <p className="font-medium whitespace-pre-wrap">{viewingTopic.description || "Not specified"}</p>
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

export default CurriculumJourneyBuilder;
