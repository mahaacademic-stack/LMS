# CyberLearn: Cybersecurity Education Platform
## University Project Report

---

## Executive Summary

CyberLearn is a comprehensive web-based cybersecurity education platform designed to facilitate competency-based learning for students, enable efficient assessment management for teachers, and provide administrative oversight capabilities. The platform leverages modern web technologies to deliver a secure, scalable, and user-friendly educational experience.

**Key Achievements:**
- Full-stack web application with role-based access control
- Competency-based curriculum management system
- Real-time progress tracking and assessment tools
- Secure authentication and data protection
- Responsive design for cross-device compatibility

---

## 1. Introduction

### 1.1 Project Background

In the rapidly evolving field of cybersecurity, there is a critical need for structured educational platforms that can track student competency development across multiple learning areas. CyberLearn addresses this need by providing a comprehensive platform that aligns with established cybersecurity frameworks and supports competency-based learning.

### 1.2 Project Objectives

1. **Primary Objective**: Develop a secure, scalable web application for cybersecurity education
2. **User Management**: Implement role-based access for administrators, teachers, and students
3. **Curriculum Management**: Create tools for organizing and structuring cybersecurity topics
4. **Assessment System**: Enable teachers to assess student competency levels
5. **Progress Tracking**: Provide real-time visibility into student learning journeys

### 1.3 Scope

The platform encompasses:
- User authentication and authorization
- Curriculum management and journey building
- Student assessment and progress tracking
- Administrative analytics and reporting
- Learning materials management
- Class and student enrollment management

---

## 2. System Overview

### 2.1 System Architecture

CyberLearn follows a modern three-tier architecture:

```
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
```

### 2.2 Technology Stack

#### Frontend Technologies
- **React 18.3.1**: Modern UI library for building interactive interfaces
- **TypeScript**: Type-safe development for reduced errors
- **Vite**: Fast build tool and development server
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **shadcn/ui**: High-quality, accessible UI components
- **React Router v6**: Client-side routing
- **TanStack Query v5**: Server state management and caching
- **React Hook Form**: Efficient form handling with validation
- **Zod**: Schema validation library

#### Backend Technologies
- **Supabase**: Backend-as-a-Service platform
- **PostgreSQL**: Robust relational database
- **Deno**: Secure runtime for edge functions
- **Row Level Security (RLS)**: Database-level access control

#### Additional Tools
- **Lucide React**: Icon library
- **Recharts**: Data visualization
- **Sonner**: Toast notifications
- **date-fns**: Date manipulation utilities

---

## 3. Features & Functionality

### 3.1 User Roles & Permissions

#### Administrator Role
- **User Management**: Create, edit, delete users; reset passwords
- **System Analytics**: View platform-wide usage statistics
- **Curriculum Management**: Oversee all curriculum content
- **Full Access**: Complete system visibility and control

#### Teacher Role
- **Class Management**: Create and manage classes
- **Student Assessment**: Evaluate student competency levels
- **Progress Monitoring**: Track individual and class progress
- **Report Generation**: Create performance reports
- **Curriculum Access**: View and utilize curriculum materials

#### Student Role
- **Dashboard Access**: Personal learning dashboard
- **Progress Tracking**: View own competency development
- **Learning Materials**: Access educational resources
- **Assessment History**: Review past assessments and feedback
- **Class Enrollment**: View enrolled classes

### 3.2 Core Features

#### 3.2.1 Authentication System
- Secure email/password authentication
- Auto-confirmation for development (configurable)
- Session persistence with automatic token refresh
- Password reset functionality
- Role-based access control

#### 3.2.2 Curriculum Management
- **Topic Organization**: Structured by Learning Areas and Elements
- **Competency Levels**: Five-tier system (Emerging, Developing, Securing, Consolidating, Mastering)
- **Sub-topics**: Hierarchical content organization
- **Prerequisites**: Define topic dependencies
- **Learning Objectives**: Clear goal setting
- **Resource Linking**: Attach external learning materials
- **Duration Tracking**: Estimated time for topic completion
- **CyBOK Integration**: Alignment with Cyber Security Body of Knowledge

#### 3.2.3 Curriculum Journey Builder
- **Visual Flow Diagram**: Snake-pattern visualization of learning paths
- **Interactive Nodes**: Click for details, drag to reorder
- **Color-Coded Competency**: Visual competency level indicators
- **Prerequisites Highlighting**: Show topic dependencies
- **Sequential Flow**: Five items per row with alternating pattern

#### 3.2.4 Assessment System
- **Multi-level Rating**: Rate students across competency levels
- **Feedback Mechanism**: Provide detailed feedback
- **Assessment History**: Track progress over time
- **Teacher Assignment**: Link assessments to evaluating teacher
- **Timestamp Tracking**: Record assessment dates

#### 3.2.5 Progress Tracking
- **Completion Percentage**: Quantitative progress metrics
- **Current Competency**: Track competency level per topic
- **Last Access**: Monitor student engagement
- **Visual Progress Indicators**: Charts and graphs
- **Historical Data**: Longitudinal progress views

#### 3.2.6 User Management Portal
- **CRUD Operations**: Full user lifecycle management
- **Role Assignment**: Assign admin, teacher, or student roles
- **Password Reset**: Secure password reset via edge function
- **User Search**: Filter and find users
- **Bulk Operations**: Manage multiple users efficiently

#### 3.2.7 Analytics & Reporting
- **Dashboard Visualizations**: Charts and graphs for key metrics
- **Student Performance**: Aggregate and individual statistics
- **Class Analytics**: Class-level performance insights
- **Competency Distribution**: View competency level distribution
- **Engagement Metrics**: Track platform usage

---

## 4. Database Design

### 4.1 Database Schema

#### 4.1.1 Profiles Table
```sql
CREATE TABLE profiles (
  id UUID PRIMARY KEY,
  email TEXT NOT NULL,
  full_name TEXT NOT NULL,
  role user_role DEFAULT 'student',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

#### 4.1.2 User Roles Table
```sql
CREATE TABLE user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id),
  role user_role NOT NULL,
  assigned_at TIMESTAMP DEFAULT NOW()
);
```

#### 4.1.3 Topics Table
```sql
CREATE TABLE topics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  topic_name TEXT NOT NULL,
  learning_area TEXT NOT NULL,
  element TEXT NOT NULL,
  competency_level competency_level NOT NULL,
  description TEXT,
  sub_topics JSON,
  prerequisites TEXT,
  learning_objectives TEXT,
  resources_link TEXT,
  duration_minutes INTEGER,
  progression_step TEXT,
  cybok_area TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

#### 4.1.4 Classes Table
```sql
CREATE TABLE classes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  teacher_id UUID REFERENCES profiles(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

#### 4.1.5 Student Classes Table
```sql
CREATE TABLE student_classes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES profiles(id),
  class_id UUID REFERENCES classes(id),
  enrolled_at TIMESTAMP DEFAULT NOW()
);
```

#### 4.1.6 Assessments Table
```sql
CREATE TABLE assessments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES profiles(id),
  teacher_id UUID REFERENCES profiles(id),
  topic_id UUID REFERENCES topics(id),
  competency_level competency_level NOT NULL,
  rating INTEGER NOT NULL,
  feedback TEXT,
  assessed_at TIMESTAMP DEFAULT NOW()
);
```

#### 4.1.7 Student Progress Table
```sql
CREATE TABLE student_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES profiles(id),
  topic_id UUID REFERENCES topics(id),
  current_competency competency_level DEFAULT 'emerging',
  completion_percentage NUMERIC DEFAULT 0,
  last_accessed_at TIMESTAMP,
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### 4.2 Database Enums

```sql
-- User Role Enum
CREATE TYPE user_role AS ENUM ('admin', 'teacher', 'student');

-- Competency Level Enum
CREATE TYPE competency_level AS ENUM (
  'emerging',
  'developing', 
  'securing',
  'consolidating',
  'mastering'
);
```

### 4.3 Row Level Security (RLS) Policies

The platform implements comprehensive RLS policies to ensure data security:

#### Profiles Table Policies
- Users can view their own profile
- Users can update their own profile
- Admins can view all profiles

#### User Roles Table Policies
- Users can view their own roles
- System handles role verification via functions

#### Topics Table Policies
- All authenticated users can read topics
- Only admins can create/update/delete topics

#### Classes Table Policies
- Teachers can view their own classes
- Students can view classes they're enrolled in
- Teachers can manage their own classes

#### Assessments Table Policies
- Students can view their own assessments
- Teachers can view and create assessments
- Teachers can only assess students in their classes

#### Student Progress Table Policies
- Students can view their own progress
- Teachers can view progress of enrolled students

---

## 5. Implementation Details

### 5.1 Component Architecture

The application follows a modular component architecture:

```
src/
├── components/
│   ├── ui/              # Reusable UI components (shadcn)
│   ├── AuthGuard.tsx    # Route protection component
│   ├── CurriculumDiagram.tsx
│   └── SequentialFlowDiagram.tsx
├── pages/
│   ├── Index.tsx        # Landing page
│   ├── Auth.tsx         # Authentication
│   ├── AdminDashboard.tsx
│   ├── TeacherDashboard.tsx
│   ├── StudentDashboard.tsx
│   ├── UserManagement.tsx
│   ├── CurriculumManagement.tsx
│   ├── CurriculumJourneyBuilder.tsx
│   ├── AssessStudents.tsx
│   ├── StudentProgress.tsx
│   └── ...
├── integrations/
│   ├── supabase/
│   │   ├── client.ts
│   │   └── types.ts
│   └── external-supabase/
│       └── client.ts
├── hooks/
│   ├── use-toast.ts
│   └── use-mobile.tsx
└── lib/
    └── utils.ts
```

### 5.2 Authentication Flow

```typescript
// AuthGuard Component
const AuthGuard = ({ children, requiredRole }) => {
  const [user, setUser] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      navigate('/auth');
      return;
    }
    
    // Verify role if required
    if (requiredRole) {
      const { data: role } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', user.id)
        .single();
      
      if (role?.role !== requiredRole) {
        navigate('/unauthorized');
        return;
      }
    }
    
    setUser(user);
    setLoading(false);
  };

  if (loading) return <Loader />;
  return user ? children : null;
};
```

### 5.3 Edge Functions

#### Password Reset Function
```typescript
// supabase/functions/reset-user-password/index.ts
serve(async (req) => {
  // Verify admin authorization
  const authHeader = req.headers.get('Authorization');
  const token = authHeader.replace('Bearer ', '');
  const { data: { user } } = await supabaseAdmin.auth.getUser(token);
  
  // Check admin role
  const { data: roleData } = await supabaseAdmin
    .from('user_roles')
    .select('role')
    .eq('user_id', user.id)
    .eq('role', 'admin')
    .single();
  
  if (!roleData) throw new Error('Unauthorized');
  
  // Get request data
  const { userId, newPassword } = await req.json();
  
  // Validate password
  if (newPassword.length < 8) {
    throw new Error('Password must be at least 8 characters');
  }
  
  // Reset password
  await supabaseAdmin.auth.admin.updateUserById(
    userId,
    { password: newPassword }
  );
  
  return new Response(
    JSON.stringify({ success: true }),
    { status: 200 }
  );
});
```

### 5.4 State Management

The application uses TanStack Query for server state management:

```typescript
// Example: Fetching topics
const { data: topics, isLoading } = useQuery({
  queryKey: ['topics'],
  queryFn: async () => {
    const { data, error } = await supabase
      .from('topics')
      .select('*')
      .order('learning_area', { ascending: true });
    
    if (error) throw error;
    return data;
  }
});

// Example: Creating an assessment
const createAssessment = useMutation({
  mutationFn: async (assessment) => {
    const { data, error } = await supabase
      .from('assessments')
      .insert(assessment)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },
  onSuccess: () => {
    queryClient.invalidateQueries(['assessments']);
    toast.success('Assessment created successfully');
  }
});
```

### 5.5 Form Validation

Using React Hook Form with Zod:

```typescript
const userSchema = z.object({
  full_name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string()
    .min(8, "Password must be at least 8 characters")
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 
      "Must include uppercase, lowercase, and number"),
  role: z.enum(["admin", "teacher", "student"])
});

const form = useForm({
  resolver: zodResolver(userSchema),
  defaultValues: {
    full_name: "",
    email: "",
    password: "",
    role: "student"
  }
});
```

---

## 6. Security Considerations

### 6.1 Authentication Security
- Secure password hashing via Supabase Auth
- Session token management with automatic refresh
- Password complexity requirements (min 8 chars, uppercase, lowercase, number)
- Secure password reset via edge functions with admin verification

### 6.2 Authorization Security
- Row Level Security (RLS) at database level
- Role-based access control (RBAC)
- AuthGuard component for route protection
- Server-side role verification in edge functions

### 6.3 Data Security
- HTTPS encryption for all communications
- Environment variable management for sensitive keys
- Service role key used only in secure edge functions
- SQL injection prevention via parameterized queries

### 6.4 API Security
- CORS configuration for cross-origin requests
- JWT token validation
- Authorization header verification
- Request validation and sanitization

---

## 7. User Interface Design

### 7.1 Design System

The platform implements a consistent design system using Tailwind CSS with semantic tokens:

```css
/* Primary Colors */
--primary: Custom HSL values
--primary-foreground: Text on primary surfaces

/* Background Colors */
--background: Main background color
--foreground: Main text color

/* UI Components */
--card: Card background
--card-foreground: Card text
--border: Border color
--input: Input field styling

/* Semantic Colors */
--destructive: Error/delete actions
--muted: Muted backgrounds
--accent: Accent highlights
```

### 7.2 Responsive Design

The platform is fully responsive with breakpoints:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

### 7.3 Accessibility

- Semantic HTML elements
- ARIA labels for interactive elements
- Keyboard navigation support
- Screen reader compatibility
- High contrast color schemes
- Focus indicators

---

## 8. Testing & Quality Assurance

### 8.1 Testing Strategy

1. **Unit Testing**: Component-level testing
2. **Integration Testing**: Feature workflow testing
3. **User Acceptance Testing**: Real-world scenario validation
4. **Security Testing**: Vulnerability assessment

### 8.2 Quality Metrics

- TypeScript for type safety
- ESLint for code quality
- Consistent code formatting
- Component modularity
- DRY principles

---

## 9. Deployment & DevOps

### 9.1 Development Environment

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### 9.2 Production Deployment

- **Frontend**: Deployed via Lovable platform
- **Backend**: Supabase managed infrastructure
- **Database**: PostgreSQL on Supabase
- **Edge Functions**: Auto-deployed via Supabase

### 9.3 Environment Configuration

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_anon_key
VITE_EXTERNAL_SUPABASE_KEY=external_db_key
```

---

## 10. Challenges & Solutions

### 10.1 Challenge: Password Reset Security

**Problem**: Client-side password reset requires service role key, which cannot be exposed.

**Solution**: Implemented edge function `reset-user-password` that:
- Runs on secure server environment
- Verifies admin authorization
- Uses service role key securely
- Validates password requirements
- Returns success/error to client

### 10.2 Challenge: RLS Policy Complexity

**Problem**: Initial RLS policies caused infinite recursion with nested role checks.

**Solution**: Simplified policies to use direct `auth.uid()` checks instead of complex nested queries.

### 10.3 Challenge: Curriculum Visualization

**Problem**: Need to visualize complex curriculum relationships and progressions.

**Solution**: Implemented snake diagram with:
- Color-coded competency levels
- Interactive node interactions
- Drag-and-drop reordering
- Prerequisite highlighting

---

## 11. Future Enhancements

### 11.1 Planned Features
1. **Real-time Collaboration**: Live editing for teachers
2. **Mobile Application**: Native iOS/Android apps
3. **AI-Powered Recommendations**: Personalized learning paths
4. **Gamification**: Badges, points, and achievements
5. **Video Integration**: Embedded learning videos
6. **Discussion Forums**: Student collaboration spaces
7. **Assignment Submission**: File upload and grading
8. **Calendar Integration**: Schedule management
9. **Email Notifications**: Progress updates and reminders
10. **Advanced Analytics**: Machine learning insights

### 11.2 Scalability Considerations
- Database indexing optimization
- Caching strategy implementation
- CDN integration for static assets
- Load balancing for high traffic
- Microservices architecture migration

---

## 12. Conclusion

### 12.1 Project Summary

CyberLearn successfully delivers a comprehensive cybersecurity education platform that addresses the key requirements of modern competency-based learning. The platform provides:

- **Secure & Scalable**: Built on enterprise-grade technologies
- **User-Friendly**: Intuitive interface for all user roles
- **Feature-Rich**: Comprehensive tools for education management
- **Maintainable**: Clean architecture and modern best practices
- **Extensible**: Designed for future feature additions

### 12.2 Learning Outcomes

Through this project, the following competencies were developed:

1. **Full-Stack Development**: End-to-end application development
2. **Database Design**: Relational database schema design and optimization
3. **Security Implementation**: Authentication, authorization, and data protection
4. **Modern Web Technologies**: React, TypeScript, Tailwind CSS mastery
5. **API Development**: RESTful API and edge function implementation
6. **UI/UX Design**: User-centered design principles
7. **DevOps Practices**: Deployment and environment management
8. **Project Management**: Agile development methodologies

### 12.3 Impact

CyberLearn demonstrates a production-ready solution for cybersecurity education that can:
- Improve student learning outcomes through structured competency tracking
- Reduce teacher workload with efficient assessment tools
- Provide administrators with actionable insights
- Scale to support growing educational programs

---

## 13. Appendices

### Appendix A: Technology References

- React Documentation: https://react.dev/
- TypeScript Documentation: https://www.typescriptlang.org/
- Supabase Documentation: https://supabase.com/docs
- Tailwind CSS Documentation: https://tailwindcss.com/
- shadcn/ui Components: https://ui.shadcn.com/

### Appendix B: Project Repository

Project URL: https://lovable.dev/projects/6801d1f9-bc1b-4138-bb52-425bd5f1bb7d

### Appendix C: Competency Level Definitions

1. **Emerging**: Basic awareness and understanding
2. **Developing**: Developing skills with support
3. **Securing**: Independent application of skills
4. **Consolidating**: Confident and consistent performance
5. **Mastering**: Expert-level understanding and teaching ability

### Appendix D: Database ER Diagram

```
┌──────────────┐       ┌──────────────┐       ┌──────────────┐
│   Profiles   │───────│  User Roles  │       │    Topics    │
│   (Users)    │       │              │       │              │
└──────┬───────┘       └──────────────┘       └──────┬───────┘
       │                                              │
       │ ┌──────────────┐                            │
       ├─│   Classes    │                            │
       │ └──────┬───────┘                            │
       │        │                                     │
       │ ┌──────▼──────────┐                         │
       ├─│ Student Classes │                         │
       │ └─────────────────┘                         │
       │                                              │
       │ ┌──────────────┐                            │
       ├─│ Assessments  │────────────────────────────┤
       │ └──────────────┘                            │
       │                                              │
       │ ┌──────────────────┐                        │
       └─│ Student Progress │────────────────────────┘
         └──────────────────┘
```

### Appendix E: API Endpoints

#### Supabase REST API Endpoints
- `GET /rest/v1/profiles` - Fetch user profiles
- `POST /rest/v1/profiles` - Create user profile
- `PATCH /rest/v1/profiles` - Update user profile
- `GET /rest/v1/topics` - Fetch curriculum topics
- `POST /rest/v1/topics` - Create new topic
- `GET /rest/v1/assessments` - Fetch assessments
- `POST /rest/v1/assessments` - Create assessment
- `GET /rest/v1/student_progress` - Fetch progress data

#### Edge Functions
- `POST /functions/v1/reset-user-password` - Admin password reset

---

## Glossary

**RLS**: Row Level Security - Database-level access control
**RBAC**: Role-Based Access Control - Permission system based on user roles
**JWT**: JSON Web Token - Secure token for authentication
**CRUD**: Create, Read, Update, Delete - Basic data operations
**UI/UX**: User Interface/User Experience - Design aspects
**API**: Application Programming Interface - Software communication interface
**SPA**: Single Page Application - Web app architecture
**CyBOK**: Cyber Security Body of Knowledge - Cybersecurity framework
**PostgreSQL**: Open-source relational database system
**TypeScript**: Typed superset of JavaScript

---

## Acknowledgments

This project was developed using modern web technologies and best practices. Special thanks to the open-source community for providing excellent tools and libraries that made this project possible.

**Technologies Used:**
- React Team for React framework
- Microsoft for TypeScript
- Vercel for shadcn/ui components
- Supabase team for backend infrastructure
- Tailwind Labs for Tailwind CSS
- TanStack for Query library

---

**Document Information**
- **Project Name**: CyberLearn - Cybersecurity Education Platform
- **Document Version**: 1.0
- **Last Updated**: December 2025
- **Platform**: Web Application
- **Status**: Production Ready

---

*End of Report*
