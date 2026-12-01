import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import AdminAnalytics from "./pages/AdminAnalytics";
import TeacherDashboard from "./pages/TeacherDashboard";
import TeacherClasses from "./pages/TeacherClasses";
import TeacherReports from "./pages/TeacherReports";
import CurriculumJourneyBuilder from "./pages/CurriculumJourneyBuilder";
import StudentDashboard from "./pages/StudentDashboard";
import StudentLearningMaterials from "./pages/StudentLearningMaterials";
import StudentAssessments from "./pages/StudentAssessments";
import StudentProgress from "./pages/StudentProgress";
import UserManagement from "./pages/UserManagement";
import CurriculumManagement from "./pages/CurriculumManagement";
import AssessStudents from "./pages/AssessStudents";
import NotFound from "./pages/NotFound";
import Unauthorized from "./pages/Unauthorized";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/analytics" element={<AdminAnalytics />} />
          <Route path="/admin/users" element={<UserManagement />} />
          <Route path="/admin/curriculum" element={<CurriculumManagement />} />
          <Route path="/teacher" element={<TeacherDashboard />} />
          <Route path="/teacher/classes" element={<TeacherClasses />} />
          <Route path="/teacher/reports" element={<TeacherReports />} />
          <Route path="/teacher/journey-builder" element={<CurriculumJourneyBuilder />} />
          <Route path="/teacher/assess" element={<AssessStudents />} />
          <Route path="/student" element={<StudentDashboard />} />
          <Route path="/student/materials" element={<StudentLearningMaterials />} />
          <Route path="/student/assessments" element={<StudentAssessments />} />
          <Route path="/student/progress" element={<StudentProgress />} />
          <Route path="/unauthorized" element={<Unauthorized />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
