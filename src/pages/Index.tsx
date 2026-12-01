import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Shield, Lock, Users, TrendingUp, FileDown } from "lucide-react";
import heroImage from "@/assets/hero-cyber.jpg";

const Index = () => {
  const navigate = useNavigate();

  const downloadReport = () => {
    const reportContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>CyberLearn Project Report</title>
  <style>
    body { font-family: 'Times New Roman', serif; margin: 2cm; line-height: 1.6; }
    h1 { color: #2563eb; font-size: 28pt; text-align: center; margin-bottom: 20pt; border-bottom: 3px solid #2563eb; padding-bottom: 10pt; }
    h2 { color: #1e40af; font-size: 20pt; margin-top: 24pt; margin-bottom: 12pt; border-bottom: 2px solid #ddd; padding-bottom: 6pt; }
    h3 { color: #1e3a8a; font-size: 16pt; margin-top: 18pt; margin-bottom: 10pt; }
    h4 { color: #1e3a8a; font-size: 14pt; margin-top: 14pt; margin-bottom: 8pt; font-style: italic; }
    p { margin-bottom: 10pt; text-align: justify; }
    ul, ol { margin-bottom: 10pt; }
    li { margin-bottom: 6pt; }
    code, pre { font-family: 'Courier New', monospace; background: #f5f5f5; padding: 2pt 4pt; }
    pre { padding: 10pt; margin: 10pt 0; border: 1px solid #ddd; }
    table { border-collapse: collapse; width: 100%; margin: 10pt 0; }
    th, td { border: 1px solid #ddd; padding: 8pt; text-align: left; }
    th { background: #2563eb; color: white; font-weight: bold; }
    .page-break { page-break-before: always; }
    .highlight { background: #fef08a; padding: 2pt; }
    .center { text-align: center; }
  </style>
</head>
<body>

<h1>CyberLearn: Cybersecurity Education Platform</h1>
<p class="center"><strong>University Project Report</strong></p>
<p class="center"><em>A Comprehensive Web-Based Learning Management System</em></p>

<div class="page-break"></div>

<h2>Executive Summary</h2>
<p>CyberLearn is a comprehensive web-based cybersecurity education platform designed to facilitate competency-based learning for students, enable efficient assessment management for teachers, and provide administrative oversight capabilities. The platform leverages modern web technologies to deliver a secure, scalable, and user-friendly educational experience.</p>

<p><strong>Key Achievements:</strong></p>
<ul>
  <li>Full-stack web application with role-based access control</li>
  <li>Competency-based curriculum management system</li>
  <li>Real-time progress tracking and assessment tools</li>
  <li>Secure authentication and data protection</li>
  <li>Responsive design for cross-device compatibility</li>
</ul>

<h2>1. Introduction</h2>

<h3>1.1 Project Background</h3>
<p>In the rapidly evolving field of cybersecurity, there is a critical need for structured educational platforms that can track student competency development across multiple learning areas. CyberLearn addresses this need by providing a comprehensive platform that aligns with established cybersecurity frameworks and supports competency-based learning.</p>

<h3>1.2 Project Objectives</h3>
<ol>
  <li><strong>Primary Objective:</strong> Develop a secure, scalable web application for cybersecurity education</li>
  <li><strong>User Management:</strong> Implement role-based access for administrators, teachers, and students</li>
  <li><strong>Curriculum Management:</strong> Create tools for organizing and structuring cybersecurity topics</li>
  <li><strong>Assessment System:</strong> Enable teachers to assess student competency levels</li>
  <li><strong>Progress Tracking:</strong> Provide real-time visibility into student learning journeys</li>
</ol>

<h3>1.3 Scope</h3>
<p>The platform encompasses:</p>
<ul>
  <li>User authentication and authorization</li>
  <li>Curriculum management and journey building</li>
  <li>Student assessment and progress tracking</li>
  <li>Administrative analytics and reporting</li>
  <li>Learning materials management</li>
  <li>Class and student enrollment management</li>
</ul>

<div class="page-break"></div>

<h2>2. System Overview</h2>

<h3>2.1 System Architecture</h3>
<p>CyberLearn follows a modern three-tier architecture:</p>
<pre>
┌─────────────────────────────────────────┐
│         Presentation Layer              │
│    (React + TypeScript Frontend)        │
└─────────────────┬───────────────────────┘
                  │
┌─────────────────▼───────────────────────┐
│         Application Layer               │
│  (Edge Functions + Business Logic)      │
└─────────────────┬───────────────────────┘
                  │
┌─────────────────▼───────────────────────┐
│           Data Layer                    │
│  (Supabase/PostgreSQL Database)         │
└─────────────────────────────────────────┘
</pre>

<h3>2.2 Technology Stack</h3>

<h4>Frontend Technologies</h4>
<ul>
  <li><strong>React 18.3.1:</strong> Modern UI library for building interactive interfaces</li>
  <li><strong>TypeScript:</strong> Type-safe development for reduced errors</li>
  <li><strong>Vite:</strong> Fast build tool and development server</li>
  <li><strong>Tailwind CSS:</strong> Utility-first CSS framework for responsive design</li>
  <li><strong>shadcn/ui:</strong> High-quality, accessible UI components</li>
  <li><strong>React Router v6:</strong> Client-side routing</li>
  <li><strong>TanStack Query v5:</strong> Server state management and caching</li>
  <li><strong>React Hook Form:</strong> Efficient form handling with validation</li>
  <li><strong>Zod:</strong> Schema validation library</li>
</ul>

<h4>Backend Technologies</h4>
<ul>
  <li><strong>Supabase:</strong> Backend-as-a-Service platform</li>
  <li><strong>PostgreSQL:</strong> Robust relational database</li>
  <li><strong>Deno:</strong> Secure runtime for edge functions</li>
  <li><strong>Row Level Security (RLS):</strong> Database-level access control</li>
</ul>

<h4>Additional Tools</h4>
<ul>
  <li><strong>Lucide React:</strong> Icon library</li>
  <li><strong>Recharts:</strong> Data visualization</li>
  <li><strong>Sonner:</strong> Toast notifications</li>
  <li><strong>date-fns:</strong> Date manipulation utilities</li>
</ul>

<div class="page-break"></div>

<h2>3. Features & Functionality</h2>

<h3>3.1 User Roles & Permissions</h3>

<h4>Administrator Role</h4>
<ul>
  <li><strong>User Management:</strong> Create, edit, delete users; reset passwords</li>
  <li><strong>System Analytics:</strong> View platform-wide usage statistics</li>
  <li><strong>Curriculum Management:</strong> Oversee all curriculum content</li>
  <li><strong>Full Access:</strong> Complete system visibility and control</li>
</ul>

<h4>Teacher Role</h4>
<ul>
  <li><strong>Class Management:</strong> Create and manage classes</li>
  <li><strong>Student Assessment:</strong> Evaluate student competency levels</li>
  <li><strong>Progress Monitoring:</strong> Track individual and class progress</li>
  <li><strong>Report Generation:</strong> Create performance reports</li>
  <li><strong>Curriculum Access:</strong> View and utilize curriculum materials</li>
</ul>

<h4>Student Role</h4>
<ul>
  <li><strong>Dashboard Access:</strong> Personal learning dashboard</li>
  <li><strong>Progress Tracking:</strong> View own competency development</li>
  <li><strong>Learning Materials:</strong> Access educational resources</li>
  <li><strong>Assessment History:</strong> Review past assessments and feedback</li>
  <li><strong>Class Enrollment:</strong> View enrolled classes</li>
</ul>

<h3>3.2 Core Features</h3>

<h4>3.2.1 Authentication System</h4>
<ul>
  <li>Secure email/password authentication</li>
  <li>Auto-confirmation for development (configurable)</li>
  <li>Session persistence with automatic token refresh</li>
  <li>Password reset functionality</li>
  <li>Role-based access control</li>
</ul>

<h4>3.2.2 Curriculum Management</h4>
<ul>
  <li><strong>Topic Organization:</strong> Structured by Learning Areas and Elements</li>
  <li><strong>Competency Levels:</strong> Five-tier system (Emerging, Developing, Securing, Consolidating, Mastering)</li>
  <li><strong>Sub-topics:</strong> Hierarchical content organization</li>
  <li><strong>Prerequisites:</strong> Define topic dependencies</li>
  <li><strong>Learning Objectives:</strong> Clear goal setting</li>
  <li><strong>Resource Linking:</strong> Attach external learning materials</li>
  <li><strong>Duration Tracking:</strong> Estimated time for topic completion</li>
  <li><strong>CyBOK Integration:</strong> Alignment with Cyber Security Body of Knowledge</li>
</ul>

<h4>3.2.3 Curriculum Journey Builder</h4>
<ul>
  <li><strong>Visual Flow Diagram:</strong> Snake-pattern visualization of learning paths</li>
  <li><strong>Interactive Nodes:</strong> Click for details, drag to reorder</li>
  <li><strong>Color-Coded Competency:</strong> Visual competency level indicators</li>
  <li><strong>Prerequisites Highlighting:</strong> Show topic dependencies</li>
  <li><strong>Sequential Flow:</strong> Five items per row with alternating pattern</li>
</ul>

<h4>3.2.4 Assessment System</h4>
<ul>
  <li><strong>Multi-level Rating:</strong> Rate students across competency levels</li>
  <li><strong>Feedback Mechanism:</strong> Provide detailed feedback</li>
  <li><strong>Assessment History:</strong> Track progress over time</li>
  <li><strong>Teacher Assignment:</strong> Link assessments to evaluating teacher</li>
  <li><strong>Timestamp Tracking:</strong> Record assessment dates</li>
</ul>

<h4>3.2.5 Progress Tracking</h4>
<ul>
  <li><strong>Completion Percentage:</strong> Quantitative progress metrics</li>
  <li><strong>Current Competency:</strong> Track competency level per topic</li>
  <li><strong>Last Access:</strong> Monitor student engagement</li>
  <li><strong>Visual Progress Indicators:</strong> Charts and graphs</li>
  <li><strong>Historical Data:</strong> Longitudinal progress views</li>
</ul>

<h4>3.2.6 User Management Portal</h4>
<ul>
  <li><strong>CRUD Operations:</strong> Full user lifecycle management</li>
  <li><strong>Role Assignment:</strong> Assign admin, teacher, or student roles</li>
  <li><strong>Password Reset:</strong> Secure password reset via edge function</li>
  <li><strong>User Search:</strong> Filter and find users</li>
  <li><strong>Bulk Operations:</strong> Manage multiple users efficiently</li>
</ul>

<h4>3.2.7 Analytics & Reporting</h4>
<ul>
  <li><strong>Dashboard Visualizations:</strong> Charts and graphs for key metrics</li>
  <li><strong>Student Performance:</strong> Aggregate and individual statistics</li>
  <li><strong>Class Analytics:</strong> Class-level performance insights</li>
  <li><strong>Competency Distribution:</strong> View competency level distribution</li>
  <li><strong>Engagement Metrics:</strong> Track platform usage</li>
</ul>

<div class="page-break"></div>

<h2>4. Database Design</h2>

<h3>4.1 Database Schema</h3>

<h4>4.1.1 Profiles Table</h4>
<p>Stores user profile information including name, email, and role.</p>

<h4>4.1.2 User Roles Table</h4>
<p>Manages role assignments for users (admin, teacher, student).</p>

<h4>4.1.3 Topics Table</h4>
<p>Contains curriculum topics with competency levels, learning objectives, and resources.</p>

<h4>4.1.4 Classes Table</h4>
<p>Manages teacher-created classes with descriptions.</p>

<h4>4.1.5 Student Classes Table</h4>
<p>Junction table for student enrollment in classes.</p>

<h4>4.1.6 Assessments Table</h4>
<p>Records student assessments with competency ratings and feedback.</p>

<h4>4.1.7 Student Progress Table</h4>
<p>Tracks student progress through topics with completion percentages.</p>

<h3>4.2 Database Enums</h3>
<ul>
  <li><strong>user_role:</strong> admin, teacher, student</li>
  <li><strong>competency_level:</strong> emerging, developing, securing, consolidating, mastering</li>
</ul>

<h3>4.3 Row Level Security (RLS) Policies</h3>
<p>The platform implements comprehensive RLS policies to ensure data security at the database level. Key policies include:</p>
<ul>
  <li>Users can only view and modify their own profile data</li>
  <li>Students can only view their own assessments and progress</li>
  <li>Teachers can only assess students in their classes</li>
  <li>Admins have full visibility for management purposes</li>
  <li>All authenticated users can read curriculum topics</li>
</ul>

<div class="page-break"></div>

<h2>5. Implementation Details</h2>

<h3>5.1 Component Architecture</h3>
<p>The application follows a modular component architecture with clear separation of concerns:</p>
<ul>
  <li><strong>UI Components:</strong> Reusable design system components (shadcn)</li>
  <li><strong>Page Components:</strong> Route-level components for each feature</li>
  <li><strong>Utility Components:</strong> AuthGuard, diagrams, visualizations</li>
  <li><strong>Hooks:</strong> Custom React hooks for shared logic</li>
  <li><strong>Integration Layer:</strong> Supabase client and type definitions</li>
</ul>

<h3>5.2 Authentication Flow</h3>
<p>Authentication is handled through a multi-layered approach:</p>
<ol>
  <li>User submits credentials via login form</li>
  <li>Supabase Auth validates and creates session</li>
  <li>JWT token stored in localStorage with auto-refresh</li>
  <li>AuthGuard component protects routes</li>
  <li>Role verification via user_roles table</li>
  <li>Redirect to appropriate dashboard based on role</li>
</ol>

<h3>5.3 Edge Functions</h3>

<h4>Password Reset Function</h4>
<p>A secure edge function handles admin-initiated password resets:</p>
<ul>
  <li>Verifies requesting user has admin role</li>
  <li>Validates new password requirements (min 8 chars, complexity rules)</li>
  <li>Uses service role key to update user password</li>
  <li>Returns success/error response to client</li>
</ul>

<h3>5.4 State Management</h3>
<p>The application uses TanStack Query for efficient server state management:</p>
<ul>
  <li>Automatic caching and background refetching</li>
  <li>Optimistic updates for better UX</li>
  <li>Query invalidation on mutations</li>
  <li>Loading and error states management</li>
</ul>

<h3>5.5 Form Validation</h3>
<p>Forms use React Hook Form with Zod schema validation for type-safe, efficient validation:</p>
<ul>
  <li>Client-side validation before submission</li>
  <li>Type-safe error messages</li>
  <li>Reusable validation schemas</li>
  <li>Accessibility-focused error handling</li>
</ul>

<div class="page-break"></div>

<h2>6. Security Considerations</h2>

<h3>6.1 Authentication Security</h3>
<ul>
  <li>Secure password hashing via Supabase Auth</li>
  <li>Session token management with automatic refresh</li>
  <li>Password complexity requirements</li>
  <li>Secure password reset via edge functions</li>
</ul>

<h3>6.2 Authorization Security</h3>
<ul>
  <li>Row Level Security (RLS) at database level</li>
  <li>Role-based access control (RBAC)</li>
  <li>AuthGuard component for route protection</li>
  <li>Server-side role verification</li>
</ul>

<h3>6.3 Data Security</h3>
<ul>
  <li>HTTPS encryption for all communications</li>
  <li>Environment variable management for secrets</li>
  <li>Service role key isolation in edge functions</li>
  <li>SQL injection prevention via parameterized queries</li>
</ul>

<h3>6.4 API Security</h3>
<ul>
  <li>CORS configuration</li>
  <li>JWT token validation</li>
  <li>Authorization header verification</li>
  <li>Request validation and sanitization</li>
</ul>

<div class="page-break"></div>

<h2>7. User Interface Design</h2>

<h3>7.1 Design System</h3>
<p>The platform implements a consistent design system using Tailwind CSS with semantic tokens for colors, typography, spacing, and effects. This ensures visual consistency across all components.</p>

<h3>7.2 Responsive Design</h3>
<p>The platform is fully responsive with breakpoints for mobile (&lt;640px), tablet (640px-1024px), and desktop (&gt;1024px) devices.</p>

<h3>7.3 Accessibility</h3>
<ul>
  <li>Semantic HTML elements</li>
  <li>ARIA labels for interactive elements</li>
  <li>Keyboard navigation support</li>
  <li>Screen reader compatibility</li>
  <li>High contrast color schemes</li>
  <li>Focus indicators</li>
</ul>

<h2>8. Testing & Quality Assurance</h2>

<h3>8.1 Testing Strategy</h3>
<ol>
  <li><strong>Unit Testing:</strong> Component-level testing</li>
  <li><strong>Integration Testing:</strong> Feature workflow testing</li>
  <li><strong>User Acceptance Testing:</strong> Real-world scenario validation</li>
  <li><strong>Security Testing:</strong> Vulnerability assessment</li>
</ol>

<h3>8.2 Quality Metrics</h3>
<ul>
  <li>TypeScript for type safety</li>
  <li>ESLint for code quality</li>
  <li>Consistent code formatting</li>
  <li>Component modularity</li>
  <li>DRY principles</li>
</ul>

<div class="page-break"></div>

<h2>9. Deployment & DevOps</h2>

<h3>9.1 Development Environment</h3>
<p>The development environment uses modern tooling:</p>
<ul>
  <li>npm for package management</li>
  <li>Vite for fast development server</li>
  <li>Hot module replacement for instant updates</li>
</ul>

<h3>9.2 Production Deployment</h3>
<ul>
  <li><strong>Frontend:</strong> Deployed via Lovable platform</li>
  <li><strong>Backend:</strong> Supabase managed infrastructure</li>
  <li><strong>Database:</strong> PostgreSQL on Supabase</li>
  <li><strong>Edge Functions:</strong> Auto-deployed via Supabase</li>
</ul>

<h2>10. Challenges & Solutions</h2>

<h3>10.1 Challenge: Password Reset Security</h3>
<p><strong>Problem:</strong> Client-side password reset requires service role key, which cannot be exposed.</p>
<p><strong>Solution:</strong> Implemented edge function that runs in secure server environment, verifies admin authorization, and uses service role key safely.</p>

<h3>10.2 Challenge: RLS Policy Complexity</h3>
<p><strong>Problem:</strong> Initial RLS policies caused infinite recursion with nested role checks.</p>
<p><strong>Solution:</strong> Simplified policies to use direct auth.uid() checks instead of complex nested queries.</p>

<h3>10.3 Challenge: Curriculum Visualization</h3>
<p><strong>Problem:</strong> Need to visualize complex curriculum relationships and progressions.</p>
<p><strong>Solution:</strong> Implemented snake diagram with color-coded nodes, interactive features, and drag-and-drop reordering.</p>

<div class="page-break"></div>

<h2>11. Future Enhancements</h2>

<h3>11.1 Planned Features</h3>
<ol>
  <li><strong>Real-time Collaboration:</strong> Live editing for teachers</li>
  <li><strong>Mobile Application:</strong> Native iOS/Android apps</li>
  <li><strong>AI-Powered Recommendations:</strong> Personalized learning paths</li>
  <li><strong>Gamification:</strong> Badges, points, and achievements</li>
  <li><strong>Video Integration:</strong> Embedded learning videos</li>
  <li><strong>Discussion Forums:</strong> Student collaboration spaces</li>
  <li><strong>Assignment Submission:</strong> File upload and grading</li>
  <li><strong>Calendar Integration:</strong> Schedule management</li>
  <li><strong>Email Notifications:</strong> Progress updates and reminders</li>
  <li><strong>Advanced Analytics:</strong> Machine learning insights</li>
</ol>

<h3>11.2 Scalability Considerations</h3>
<ul>
  <li>Database indexing optimization</li>
  <li>Caching strategy implementation</li>
  <li>CDN integration for static assets</li>
  <li>Load balancing for high traffic</li>
</ul>

<h2>12. Conclusion</h2>

<h3>12.1 Project Summary</h3>
<p>CyberLearn successfully delivers a comprehensive cybersecurity education platform that addresses the key requirements of modern competency-based learning. The platform provides secure, scalable, user-friendly, feature-rich, maintainable, and extensible solutions for cybersecurity education.</p>

<h3>12.2 Learning Outcomes</h3>
<p>Through this project, competencies were developed in:</p>
<ul>
  <li>Full-Stack Development</li>
  <li>Database Design and Optimization</li>
  <li>Security Implementation</li>
  <li>Modern Web Technologies</li>
  <li>API Development</li>
  <li>UI/UX Design</li>
  <li>DevOps Practices</li>
  <li>Project Management</li>
</ul>

<h3>12.3 Impact</h3>
<p>CyberLearn demonstrates a production-ready solution for cybersecurity education that can improve student learning outcomes, reduce teacher workload, provide actionable insights for administrators, and scale to support growing educational programs.</p>

<div class="page-break"></div>

<h2>13. Appendices</h2>

<h3>Appendix A: Competency Level Definitions</h3>
<ol>
  <li><strong>Emerging:</strong> Basic awareness and understanding</li>
  <li><strong>Developing:</strong> Developing skills with support</li>
  <li><strong>Securing:</strong> Independent application of skills</li>
  <li><strong>Consolidating:</strong> Confident and consistent performance</li>
  <li><strong>Mastering:</strong> Expert-level understanding and teaching ability</li>
</ol>

<h3>Appendix B: Glossary</h3>
<ul>
  <li><strong>RLS:</strong> Row Level Security - Database-level access control</li>
  <li><strong>RBAC:</strong> Role-Based Access Control - Permission system based on user roles</li>
  <li><strong>JWT:</strong> JSON Web Token - Secure token for authentication</li>
  <li><strong>CRUD:</strong> Create, Read, Update, Delete - Basic data operations</li>
  <li><strong>UI/UX:</strong> User Interface/User Experience - Design aspects</li>
  <li><strong>API:</strong> Application Programming Interface - Software communication interface</li>
  <li><strong>SPA:</strong> Single Page Application - Web app architecture</li>
  <li><strong>CyBOK:</strong> Cyber Security Body of Knowledge - Cybersecurity framework</li>
</ul>

<h3>Appendix C: Acknowledgments</h3>
<p>This project was developed using modern web technologies and best practices. Special thanks to the open-source community for providing excellent tools and libraries.</p>

<p class="center"><strong>Document Information</strong></p>
<ul>
  <li><strong>Project Name:</strong> CyberLearn - Cybersecurity Education Platform</li>
  <li><strong>Document Version:</strong> 1.0</li>
  <li><strong>Last Updated:</strong> December 2025</li>
  <li><strong>Platform:</strong> Web Application</li>
  <li><strong>Status:</strong> Production Ready</li>
</ul>

<p class="center"><em>End of Report</em></p>

</body>
</html>
    `;

    const blob = new Blob([reportContent], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'CyberLearn_Project_Report.doc';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
        <div className="absolute inset-0 opacity-20">
          <img 
            src={heroImage} 
            alt="Cybersecurity learning platform" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-32">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-6">
              <Shield className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Professional Cybersecurity Education</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Master Cybersecurity Skills
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              A comprehensive learning platform for students, teachers, and administrators to track competency development in cybersecurity education
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Button 
                size="lg" 
                onClick={() => navigate("/auth")}
                className="shadow-[var(--shadow-glow)]"
              >
                Get Started
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => navigate("/auth")}
              >
                Sign In
              </Button>
              <Button 
                size="icon" 
                variant="ghost"
                onClick={downloadReport}
                title="Download Project Report"
              >
                <FileDown className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Platform Features</h2>
            <p className="text-muted-foreground text-lg">Everything you need for comprehensive cybersecurity education</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 rounded-lg border bg-card hover:shadow-[var(--shadow-elegant)] transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Role-Based Access</h3>
              <p className="text-muted-foreground">
                Tailored dashboards for students, teachers, and administrators with appropriate permissions and tools
              </p>
            </div>

            <div className="p-6 rounded-lg border bg-card hover:shadow-[var(--shadow-elegant)] transition-shadow">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Progress Tracking</h3>
              <p className="text-muted-foreground">
                Real-time competency assessment and visualization of student progress through cybersecurity topics
              </p>
            </div>

            <div className="p-6 rounded-lg border bg-card hover:shadow-[var(--shadow-elegant)] transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Lock className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Secure Platform</h3>
              <p className="text-muted-foreground">
                Built with security best practices, role-based access control, and data protection
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20" style={{ background: "var(--gradient-primary)" }}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary-foreground mb-4">
            Ready to Start Learning?
          </h2>
          <p className="text-primary-foreground/90 text-lg mb-8">
            Join our platform today and begin your cybersecurity education journey
          </p>
          <Button 
            size="lg" 
            variant="secondary"
            onClick={() => navigate("/auth")}
            className="shadow-lg"
          >
            Create Your Account
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Index;
