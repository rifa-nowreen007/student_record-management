import React, { useState, useEffect, FormEvent } from "react";
import { 
  Building2, 
  BookOpen, 
  Calendar, 
  ClipboardCheck, 
  GraduationCap, 
  Inbox, 
  Bell, 
  FileCheck, 
  Database,
  Search,
  Plus,
  Trash2,
  Edit2,
  Lock,
  Unlock,
  AlertTriangle,
  Award,
  BookMarked,
  UserCheck,
  CheckCircle2,
  Download,
  Printer,
  ChevronRight,
  TrendingUp,
  Brain,
  HelpCircle,
  FileImage,
  Sparkles,
  RefreshCw,
  LogOut,
  User,
  Check,
  ArrowRight
} from "lucide-react";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import AdvisorPanel from "./components/AdvisorPanel";
import DeveloperPortal from "./pages/DeveloperPortal";

import { 
  Student, 
  Faculty, 
  Department, 
  Course, 
  Attendance, 
  Marks, 
  TimetableEntry, 
  Assignment, 
  NotificationLog, 
  AcademicReport, 
  UserRole,
  UserSession 
} from "./types";

export default function App() {
  // Theme state
  const [isDark, setIsDark] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Sync HTML theme class for full tailwind support
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  // Core authenticated session
  const [session, setSession] = useState<UserSession | null>(null);

  // Authentication Page views tabs: 'login' | 'register' | 'forgot'
  const [authView, setAuthView] = useState<'login' | 'register' | 'forgot'>('login');

  // Login credentials states
  const [loginUsername, setLoginUsername] = useState("dean.lumina");
  const [loginRole, setLoginRole] = useState<UserRole>("Admin");
  const [loginPassword, setLoginPassword] = useState("••••••••");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // Register state inputs
  const [regFullName, setRegFullName] = useState("");
  const [regUsername, setRegUsername] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regRole, setRegRole] = useState<UserRole>("Student");
  const [regPassword, setRegPassword] = useState("");
  const [regConfirmPassword, setRegConfirmPassword] = useState("");

  // Navigation state
  const [activeTab, setActiveTab] = useState("dashboard");
  const [searchTerm, setSearchTerm] = useState("");
  const [globalSuccessToast, setGlobalSuccessToast] = useState("");

  // Core databases
  const [students, setStudents] = useState<Student[]>([]);
  const [faculty, setFaculty] = useState<Faculty[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [attendance, setAttendance] = useState<Attendance[]>([]);
  const [marks, setMarks] = useState<Marks[]>([]);
  const [timetable, setTimetable] = useState<TimetableEntry[]>([]);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [notifications, setNotifications] = useState<NotificationLog[]>([]);
  const [reports, setReports] = useState<AcademicReport[]>([]);

  // Selection states for dynamic modules
  const [selectedStudentForProfile, setSelectedStudentForProfile] = useState<Student | null>(null);
  
  // Attendance page filter states
  const [attendanceCourseId, setAttendanceCourseId] = useState("course-1");
  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendanceBulkList, setAttendanceBulkList] = useState<{ [studentId: string]: 'Present' | 'Absent' }>({});

  // Marks gradebook inputs
  const [gradeStudentId, setGradeStudentId] = useState("");
  const [gradeCourseId, setGradeCourseId] = useState("");
  const [gradeInternal, setGradeInternal] = useState(15);
  const [gradeAsgn, setGradeAsgn] = useState(15);
  const [gradePrac, setGradePrac] = useState(15);
  const [gradeSem, setGradeSem] = useState(30);

  // Modal view fields for Add/Edits
  const [studentFormOpen, setStudentFormOpen] = useState(false);
  const [editingStudentId, setEditingStudentId] = useState<string | null>(null);
  const [studentFormInput, setStudentFormInput] = useState<Partial<Student>>({
    firstName: "", lastName: "", gender: "Male", dateOfBirth: "2004-05-10",
    email: "", phone: "", address: "", departmentId: "dept-cse", year: 1, semester: 1,
    parentName: "", parentContact: "", bloodGroup: "A+"
  });

  // Course catalog assignment dialogs
  const [editingCourseId, setEditingCourseId] = useState<string | null>(null);
  const [courseFormOpen, setCourseFormOpen] = useState(false);
  const [courseFormInput, setCourseFormInput] = useState<Partial<Course>>({
    courseCode: "", courseName: "", credits: 3, semester: 1, departmentId: "dept-cse", facultyId: "fac-101", description: ""
  });

  // Assignment states submission
  const [selectedAssignmentId, setSelectedAssignmentId] = useState("asgn-1");
  const [submittingAsgnFile, setSubmittingAsgnFile] = useState<File | null>(null);
  const [isAsgnUploaded, setIsAsgnUploaded] = useState(false);

  // Trigger sync initial load (primitive sync hook)
  const [syncTrigger, setSyncTrigger] = useState(0);

  // Sync Data on mounting or trigger
  useEffect(() => {
    const loadCoreData = async () => {
      try {
        const [stRes, faRes, deRes, coRes, atRes, maRes, tiRes, asRes, noRes, reRes] = await Promise.all([
          fetch("/api/students").then(r => r.json()),
          fetch("/api/faculty").then(r => r.json()),
          fetch("/api/departments").then(r => r.json()),
          fetch("/api/courses").then(r => r.json()),
          fetch("/api/attendance").then(r => r.json()),
          fetch("/api/marks").then(r => r.json()),
          fetch("/api/timetable").then(r => r.json()),
          fetch("/api/assignments").then(r => r.json()),
          fetch("/api/notifications").then(r => r.json()),
          fetch("/api/reports").then(r => r.json())
        ]);

        setStudents(stRes);
        setFaculty(faRes);
        setDepartments(deRes);
        setCourses(coRes);
        setAttendance(atRes);
        setMarks(maRes);
        setTimetable(tiRes);
        setAssignments(asRes);
        setNotifications(noRes);
        setReports(reRes);

        // Preseed dropdown selections with loaded entities indexers safely
        if (stRes.length > 0 && !gradeStudentId) setGradeStudentId(stRes[0].id);
        if (coRes.length > 0 && !gradeCourseId) setGradeCourseId(coRes[0].id);
      } catch (err) {
        console.error("Critical communications sync failure: Verify node context server is active.", err);
      }
    };
    loadCoreData();
  }, [syncTrigger, session]);

  // Toast auto reset
  useEffect(() => {
    if (globalSuccessToast) {
      const t = setTimeout(() => {
        setGlobalSuccessToast("");
      }, 4000);
      return () => clearTimeout(t);
    }
  }, [globalSuccessToast]);

  const dispatchToast = (msg: string) => {
    setGlobalSuccessToast(msg);
  };

  // Auth logout
  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setSession(null);
    setSearchTerm("");
    setActiveTab("dashboard");
    dispatchToast("Session dismantled. Encrypted JWT terminated.");
  };

  // Unified login handler
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: loginUsername,
          password: loginPassword,
          role: loginRole
        })
      });
      const data = await response.json();
      if (response.ok && data.user) {
        setSession({
          fullName: data.user.fullName,
          username: data.user.username,
          email: data.user.email,
          phone: data.user.phone,
          role: loginRole, // Override role dynamically with selected
          photo: data.user.photo,
          studentId: data.user.studentId,
          facultyId: data.user.facultyId
        });
        dispatchToast(`Access Granted! Created JWT Token: ${data.token.substring(0, 24)}...`);
      } else {
        alert(data.error || "Login fail. Please verify coordinates.");
      }
    } catch {
      alert("Server Offline: Check terminal for port bindings.");
    }
  };

  // Unified registration
  const handleRegisterInput = async (e: React.FormEvent) => {
    e.preventDefault();
    if (regPassword !== regConfirmPassword) {
      alert("Passwords mismatch.");
      return;
    }
    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: regFullName,
          username: regUsername,
          email: regEmail,
          phone: regPhone,
          password: regPassword,
          role: regRole
        })
      });
      const data = await response.json();
      if (response.ok) {
        dispatchToast(data.message);
        setAuthView('login');
        setLoginUsername(regUsername);
        setLoginRole(regRole);
      } else {
        alert(data.error || "Registry fail.");
      }
    } catch {
      alert("Communications offline.");
    }
  };

  // Student register creation / updates
  const handleSaveStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    const endpoint = editingStudentId ? `/api/students/${editingStudentId}` : "/api/students";
    const method = editingStudentId ? "PUT" : "POST";

    const payload = {
      ...studentFormInput,
      photo: studentFormInput.photo || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150"
    };

    try {
      const response = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await response.json();
      if (response.ok) {
        dispatchToast(editingStudentId ? "Student profile metrics updated securely." : "Student account register structured.");
        setStudentFormOpen(false);
        setEditingStudentId(null);
        setSyncTrigger(prev => prev + 1);
      }
    } catch {
      alert("Database offline.");
    }
  };

  // Grade placement register form
  const handleSaveGrade = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch("/api/marks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentId: gradeStudentId,
          courseId: gradeCourseId,
          internalMarks: Number(gradeInternal),
          assignmentMarks: Number(gradeAsgn),
          practicalMarks: Number(gradePrac),
          semesterMarks: Number(gradeSem)
        })
      });
      if (response.ok) {
        dispatchToast("Academics grade record published successfully.");
        setSyncTrigger(prev => prev + 1);
      }
    } catch {
      alert("Database error.");
    }
  };

  // Submit bulk attendance
  const submitBulkAttendanceLog = async () => {
    // Collect bulk index list mapping
    const payload = Object.entries(attendanceBulkList).map(([studentId, status]) => ({
      studentId,
      courseId: attendanceCourseId,
      date: attendanceDate,
      status
    }));

    if (payload.length === 0) {
      alert("Please mark at least one student attendance status.");
      return;
    }

    try {
      const response = await fetch("/api/attendance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await response.json();
      if (response.ok) {
        dispatchToast(data.message);
        setSyncTrigger(prev => prev + 1);
      }
    } catch {
      alert("Communications failure during attendance register commit.");
    }
  };

  // Trigger download simulated files
  const downloadSimulatedReport = (rep: AcademicReport) => {
    dispatchToast(`Mock document download initiated: ${rep.title}.${rep.format.toLowerCase()}`);
    window.print(); // Offers ready-to-print action dynamically!
  };

  // Mark all notifications read
  const handleMarkNotifRead = async () => {
    await fetch("/api/notifications/read-all", { method: "POST" });
    setSyncTrigger(prev => prev + 1);
  };

  // Custom calculate CGPA for dynamic stats card
  const getSelectedStudentGPAStats = (studId: string) => {
    const marksList = marks.filter(m => m.studentId === studId);
    if (marksList.length === 0) return { gpa: "N/A", cgpa: "7.8" };
    
    // Simple mock GPA scale conversion
    const scale = { 'O': 10, 'A+': 9, 'A': 8, 'B+': 7, 'B': 6, 'RA': 0 };
    const totalPoints = marksList.reduce((acc, m) => acc + (scale[m.grade] || 0), 0);
    const avg = totalPoints / marksList.length;
    return { gpa: avg.toFixed(2), cgpa: (avg * 0.95).toFixed(2) };
  };

  // Active Role
  const role = session ? session.role : "Admin";

  // Pre-seed core bulk attendance toggling list on course load
  useEffect(() => {
    if (students.length > 0) {
      const seedMap: typeof attendanceBulkList = {};
      students.forEach(s => {
        // Find existing record
        const matches = attendance.find(a => a.studentId === s.id && a.courseId === attendanceCourseId && a.date === attendanceDate);
        seedMap[s.id] = matches ? matches.status : 'Present'; // Default present
      });
      setAttendanceBulkList(seedMap);
    }
  }, [students, attendanceCourseId, attendanceDate, attendance]);


  // FILTER OUT SEARCH AND GLOVAL QUERY
  const filteredStudents = students.filter(s => {
    const fullName = `${s.firstName} ${s.lastName}`.toLowerCase();
    const query = searchTerm.toLowerCase();
    return fullName.includes(query) || s.registerNumber.toLowerCase().includes(query) || s.email.toLowerCase().includes(query);
  });

  const filteredFaculty = faculty.filter(f => {
    const query = searchTerm.toLowerCase();
    return f.facultyName.toLowerCase().includes(query) || f.email.toLowerCase().includes(query) || f.designation.toLowerCase().includes(query);
  });

  const filteredCourses = courses.filter(c => {
    const query = searchTerm.toLowerCase();
    return c.courseName.toLowerCase().includes(query) || c.courseCode.toLowerCase().includes(query);
  });

  // Calculate generic dashboard statistic cards numbers
  const totalStudentsCount = students.length;
  const totalFacultyCount = faculty.length;
  const totalDeptsCount = departments.length;
  const totalCoursesCount = courses.length;
  
  // Overall attendance rate
  const calculatedAttendanceRate = attendance.length > 0 
    ? ((attendance.filter(a => a.status === 'Present').length / attendance.length) * 100).toFixed(1)
    : "88.5";

  // Mock layout configurations
  const designBodyClass = `min-h-screen font-sans antialiased transition-colors duration-300 ${
    isDark ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'
  }`;

  // ===============================================
  // SPLIT-SCREEN AUTHENTICATION PAGE (Login / Register)
  // ===============================================
  if (!session) {
    return (
      <div className={designBodyClass}>
        <div id="auth-box-wrapper" className="flex min-h-screen flex-col lg:flex-row">
          
          {/* Left panel: Illustrated campus showcase card */}
          <div className="relative flex-1 bg-gradient-to-tr from-slate-900 via-indigo-950 to-blue-900 p-8 flex flex-col justify-between text-white lg:p-16">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/30 via-slate-900/40 to-slate-950 opacity-90" />
            
            <div className="relative z-10 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/25">
                <Sparkles size={22} className="animate-pulse" />
              </div>
              <div>
                <h1 className="text-xl font-bold font-sans tracking-tight">Lumina University</h1>
                <span className="text-[10px] font-mono tracking-widest uppercase text-blue-400">Security Access Port</span>
              </div>
            </div>

            <div className="relative z-10 my-auto py-12 max-w-lg">
              <span className="inline-block rounded-full bg-blue-500/10 border border-blue-500/20 px-3.5 py-1 text-xs font-semibold text-blue-400 mb-4">
                Enterprise Placement Showcase App
              </span>
              <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl text-white">
                The absolute standard in student records orchestration.
              </h2>
              <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                Designed to meet rigorous final-year college presentation criteria. Powered by bulletproof JWT security models, multi-role granular clearance panels, real-time bulk grading matrices, and responsive interactive visualizations.
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-6">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-mono text-slate-400">Core Node Server Listening on Port 3000</span>
              </div>
              <span className="text-[10px] text-slate-500 font-mono">LUM-SIS PRO v3.2</span>
            </div>
          </div>

          {/* Right panel: Glassmorphic interactive auth forms */}
          <div className="lg:w-[500px] bg-white flex flex-col justify-center px-6 py-12 dark:bg-slate-900/95 border-l border-slate-200/50 dark:border-slate-800">
            <div className="mx-auto w-full max-w-sm">
              
              {/* Login UI form */}
              {authView === 'login' && (
                <form id="auth-login-form" onSubmit={handleLogin} className="space-y-5">
                  <div>
                    <h3 className="text-2xl font-bold tracking-tight text-slate-800 dark:text-slate-100">Access Lumina Portal</h3>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Please select security role clearance and authorize coordinates.</p>
                  </div>

                  <div className="space-y-4">
                    
                    {/* Role selector inside Login */}
                    <div>
                      <label className="text-[10px] uppercase tracking-wider font-bold text-slate-400 block mb-1">Clearance Clearance Level</label>
                      <div className="grid grid-cols-3 gap-2">
                        {(['Admin', 'Faculty', 'Student'] as UserRole[]).map((r) => (
                          <button
                            key={r}
                            type="button"
                            onClick={() => {
                              setLoginRole(r);
                              if (r === 'Admin') setLoginUsername("dean.lumina");
                              if (r === 'Faculty') setLoginUsername("alan.turing@lumina.edu");
                              if (r === 'Student') setLoginUsername("marcus.aurelius@lumina.edu");
                            }}
                            className={`rounded-lg py-2 text-xs font-bold border transition-all ${
                              loginRole === r 
                                ? 'bg-blue-600 border-blue-600 text-white shadow-sm shadow-blue-500/10' 
                                : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-400'
                            }`}
                          >
                            {r === 'Admin' ? '🛡️ Admin' : (r === 'Faculty' ? '🎓 Faculty' : '🧑 Student')}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Email/Username field */}
                    <div>
                      <label className="text-[10px] uppercase tracking-wider font-bold text-slate-400 block mb-1">Username or Email</label>
                      <input
                        type="text"
                        required
                        value={loginUsername}
                        onChange={(e) => setLoginUsername(e.target.value)}
                        className="w-full h-11 rounded-lg border border-slate-200 px-3.5 text-xs font-medium text-slate-700 outline-none transition-all focus:border-blue-500 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200"
                        placeholder="username"
                      />
                    </div>

                    {/* Password field */}
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <label className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Access Keycode</label>
                        <button
                          type="button"
                          onClick={() => setAuthView('forgot')}
                          className="text-[10px] font-bold text-blue-600 hover:underline dark:text-blue-400"
                        >
                          Forgot Key?
                        </button>
                      </div>
                      <div className="relative">
                        <input
                          type={showPassword ? "text" : "password"}
                          required
                          value={loginPassword}
                          onChange={(e) => setLoginPassword(e.target.value)}
                          className="w-full h-11 rounded-lg border border-slate-200 pl-3.5 pr-12 text-xs font-medium text-slate-700 outline-none transition-all focus:border-blue-500 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute top-3 right-3 text-[10px] text-slate-400 font-bold hover:text-slate-600"
                        >
                          {showPassword ? "HIDE" : "SHOW"}
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <label className="flex items-center gap-2 select-none cursor-pointer">
                        <input
                          type="checkbox"
                          checked={rememberMe}
                          onChange={(e) => setRememberMe(e.target.checked)}
                          className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 h-4.5 w-4.5"
                        />
                        <span className="text-xs text-slate-500 dark:text-slate-400">Remember session cache</span>
                      </label>
                    </div>

                  </div>

                  <button
                    type="submit"
                    className="w-full h-11 rounded-xl bg-blue-600 transition-all font-bold text-xs text-white hover:bg-blue-700 shadow-md shadow-blue-500/10 flex items-center justify-center gap-2 hover:scale-102 active:scale-98"
                  >
                    Authenticate with JWT
                    <ArrowRight size={13} />
                  </button>

                  <div className="pt-2 text-center border-t border-slate-100 dark:border-slate-800">
                    <span className="text-xs text-slate-400">New system registration?</span>
                    <button
                      type="button"
                      onClick={() => setAuthView('register')}
                      className="ml-1.5 text-xs font-bold text-blue-600 hover:underline dark:text-blue-400 animate-pulse"
                    >
                      Initialize Register Link
                    </button>
                  </div>
                </form>
              )}

              {/* Register Page Form */}
              {authView === 'register' && (
                <form id="auth-register-form" onSubmit={handleRegisterInput} className="space-y-4">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-slate-800 dark:text-slate-100">Core Registration</h3>
                    <p className="text-xs text-slate-400 dark:text-slate-500">Seed a customized student or faculty card profile to test dynamically.</p>
                  </div>

                  <div className="space-y-3.5 max-h-[420px] overflow-y-auto pr-1 scrollbar-thin">
                    
                    {/* Role setup */}
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Target Account Group</label>
                      <select
                        value={regRole}
                        onChange={(e) => setRegRole(e.target.value as UserRole)}
                        className="w-full rounded-lg border border-slate-200 p-2 text-xs font-medium dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200"
                      >
                        <option value="Student">Student Clearances</option>
                        <option value="Faculty">Faculty Clearances</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Full Legal Name</label>
                      <input
                        type="text"
                        required
                        value={regFullName}
                        onChange={(e) => setRegFullName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs outline-none dark:bg-slate-800 dark:border-slate-700"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Campus Username</label>
                      <input
                        type="text"
                        required
                        value={regUsername}
                        onChange={(e) => setRegUsername(e.target.value)}
                        placeholder="john.doe"
                        className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs outline-none dark:bg-slate-800 dark:border-slate-700"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">verified Email</label>
                      <input
                        type="email"
                        required
                        value={regEmail}
                        onChange={(e) => setRegEmail(e.target.value)}
                        placeholder="john@lumina.edu"
                        className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs outline-none dark:bg-slate-800 dark:border-slate-700"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Emergency contact Phone</label>
                      <input
                        type="tel"
                        value={regPhone}
                        onChange={(e) => setRegPhone(e.target.value)}
                        placeholder="+1 (555) 012-3211"
                        className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs outline-none dark:bg-slate-800 dark:border-slate-700"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Access Passphrase</label>
                      <input
                        type="password"
                        required
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs outline-none dark:bg-slate-800 dark:border-slate-700"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Confirm code Passphrase</label>
                      <input
                        type="password"
                        required
                        value={regConfirmPassword}
                        onChange={(e) => setRegConfirmPassword(e.target.value)}
                        className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs outline-none dark:bg-slate-800 dark:border-slate-700"
                      />
                    </div>

                  </div>

                  <button
                    type="submit"
                    className="w-full h-10 rounded-xl bg-blue-600 font-bold text-xs text-white"
                  >
                    Commit Registrar Record
                  </button>

                  <div className="pt-2 text-center border-t border-slate-100 dark:border-slate-800">
                    <span className="text-xs text-slate-400 font-medium">Already have registered keys?</span>
                    <button
                      type="button"
                      onClick={() => setAuthView('login')}
                      className="ml-1.5 text-xs font-bold text-blue-600 hover:underline dark:text-blue-400"
                    >
                      Retrieve Authorization Form
                    </button>
                  </div>
                </form>
              )}

              {/* Forgot Page Modal */}
              {authView === 'forgot' && (
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-slate-800 dark:text-slate-100">Key Recovery</h3>
                    <p className="text-xs text-slate-400">Enter email and an immediate bypass notification alert will be dispatched to your inbox (Simulated).</p>
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Enter Register Email</label>
                    <input
                      type="email"
                      placeholder="address@lumina.edu"
                      className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs outline-none dark:bg-slate-800 dark:border-slate-700"
                    />
                  </div>
                  <button
                    onClick={() => {
                      alert("Simulated: Temporary passkey bypass link generated on terminal logs.");
                      setAuthView('login');
                    }}
                    className="w-full h-9 rounded-xl bg-blue-600 font-bold text-xs text-white"
                  >
                    Dispatch Key recovery
                  </button>
                  <div className="pt-2 text-center">
                    <button
                      onClick={() => setAuthView('login')}
                      className="text-xs text-slate-500 font-bold hover:underline"
                    >
                      Return to authentication login
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    );
  }

  // ===============================================
  // FULL PORTAL CORE LAYOUT (Sidebar, Topbar, Body Container)
  // ===============================================
  return (
    <div className={designBodyClass}>
      
      {/* Global notifications layout toast banner */}
      {globalSuccessToast && (
        <div 
          id="global-success-toast"
          className="fixed top-6 right-6 z-50 flex items-center gap-2.5 rounded-2xl bg-slate-900 border border-slate-800 p-4 text-xs font-bold text-white shadow-xl shadow-slate-950/20 max-w-sm animate-bounce"
        >
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500 text-white">
            <Check size={14} />
          </div>
          <div>
            <p className="font-semibold leading-none">{globalSuccessToast}</p>
          </div>
        </div>
      )}

      {/* Persistent responsive sidebar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        role={role}
        setRole={(r) => {
          // Sync loginSession dynamic details on role shift
          setSession({
            ...session,
            role: r,
            studentId: r === 'Student' ? students[0]?.id : undefined,
            facultyId: r === 'Faculty' ? faculty[0]?.id : undefined
          });
        }}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
        isDark={isDark}
        setIsDark={setIsDark}
      />

      {/* Main outer layout wrapper */}
      <div id="main-content-layout" className="flex flex-col md:pl-72">
        
        {/* Dynamic header navigation */}
        <Topbar
          role={role}
          setRole={() => {}}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          notifications={notifications}
          onMarkNotificationsRead={handleMarkNotifRead}
        />

        {/* Dynamic Inner body view frames router */}
        <main id="inner-view-router" className="p-6 md:p-10 max-w-7xl w-full mx-auto space-y-8 pb-32">
          
          {/* =======================================
              1. MAIN DASHBOARD FRAME (Unified dynamic statistics charts)
              ======================================= */}
          {activeTab === 'dashboard' && (
            <div id="tab-view-dashboard" className="space-y-6">
              
              {/* Welcome card with AI advisor button */}
              <div className="relative rounded-3xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-indigo-800 p-6 text-white shadow-lg shadow-indigo-600/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_var(--tw-gradient-stops))] from-cyan-400/20 via-transparent to-transparent opacity-90" />
                <div className="relative z-10 space-y-1">
                  <h2 className="text-lg font-bold tracking-tight">University Academic Desk</h2>
                  <p className="text-xs text-indigo-100 leading-snug">Welcome, {session.fullName}. Current term index shows stable operations with active enrollments.</p>
                </div>
                {role === 'Admin' && (
                  <button
                    onClick={() => setActiveTab('dev')}
                    className="relative z-10 px-4 py-2 bg-white text-blue-700 rounded-xl text-xs font-bold shadow transition-all hover:scale-102 active:scale-98"
                  >
                    Initialize System Export Tab
                  </button>
                )}
              </div>

              {/* STAT CARDS BENTO row */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                <div className="p-4 bg-white rounded-2xl border border-slate-200/50 dark:bg-slate-900/60 dark:border-slate-800 shadow-sm">
                  <span className="text-[10px] text-slate-400 font-bold block uppercase">Enrolled Students</span>
                  <div className="flex items-baseline gap-2 mt-1.5 justify-between">
                    <span className="text-2xl font-bold font-sans">{totalStudentsCount}</span>
                    <span className="text-[9px] text-emerald-500 font-bold bg-emerald-500/10 px-1 rounded">CS Clear</span>
                  </div>
                </div>

                <div className="p-4 bg-white rounded-2xl border border-slate-200/50 dark:bg-slate-900/60 dark:border-slate-800 shadow-sm">
                  <span className="text-[10px] text-slate-400 font-bold block uppercase">Active Faculty</span>
                  <div className="flex items-baseline gap-2 mt-1.5 justify-between">
                    <span className="text-2xl font-bold font-sans">{totalFacultyCount}</span>
                    <span className="text-[9px] text-emerald-500 font-bold bg-emerald-500/10 px-1 rounded">100% Ph.D</span>
                  </div>
                </div>

                <div className="p-4 bg-white rounded-2xl border border-slate-200/50 dark:bg-slate-900/60 dark:border-slate-800 shadow-sm">
                  <span className="text-[10px] text-slate-400 font-bold block uppercase">Departments</span>
                  <div className="flex items-baseline gap-2 mt-1.5 justify-between">
                    <span className="text-2xl font-bold font-sans">{totalDeptsCount}</span>
                    <span className="text-[9px] text-indigo-500 font-bold bg-indigo-500/10 px-1 rounded">Core ERP</span>
                  </div>
                </div>

                <div className="p-4 bg-white rounded-2xl border border-slate-200/50 dark:bg-slate-900/60 dark:border-slate-800 shadow-sm">
                  <span className="text-[10px] text-slate-400 font-bold block uppercase">Course Catalog</span>
                  <div className="flex items-baseline gap-2 mt-1.5 justify-between">
                    <span className="text-2xl font-bold font-sans">{totalCoursesCount}</span>
                    <span className="text-[9px] text-cyan-500 font-bold bg-cyan-500/10 px-1 rounded">24 Credits</span>
                  </div>
                </div>

                <div className="p-4 bg-white rounded-2xl border border-slate-200/50 dark:bg-slate-900/60 dark:border-slate-800 shadow-sm col-span-2 md:col-span-1">
                  <span className="text-[10px] text-slate-400 font-bold block uppercase">Class Attendance</span>
                  <div className="flex items-baseline gap-2 mt-1.5 justify-between">
                    <span className="text-2xl font-bold font-sans text-emerald-600 dark:text-emerald-400">{calculatedAttendanceRate}%</span>
                    <span className="text-[9px] font-mono text-slate-400">AVG</span>
                  </div>
                </div>
              </div>

              {/* INTEGRATED EXECUTIVE AI ADVISER DEAN PORTLET */}
              <AdvisorPanel
                students={students}
                marks={marks}
                attendance={attendance}
              />

              {/* CUSTOM SVG PERFORMANCE CHARTS AND HISTOGRAM bento */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Visual Chart 1: Student Growth Timeline (Custom animated SVG) */}
                <div className="p-5 bg-white rounded-2xl border border-slate-200/50 dark:bg-slate-900/60 dark:border-slate-800 shadow-sm space-y-4">
                  <div className="flex justify-between items-center bg-slate-50 p-2 rounded-xl dark:bg-slate-800/40">
                    <h3 className="text-xs font-bold text-slate-800 dark:text-slate-300 flex items-center gap-1.5">
                      <TrendingUp size={14} className="text-blue-500" />
                      Academic Growth Timeline (Cumulative GPA Trends)
                    </h3>
                    <span className="text-[10px] font-mono font-medium text-slate-400">Target Range: 0 - 4.0</span>
                  </div>

                  <div className="relative h-44 w-full bg-slate-50/50 rounded-xl dark:bg-slate-800/20 p-2 flex flex-col justify-between">
                    {/* SVG Graphic vector graph line */}
                    <svg className="w-full h-32 overflow-visible" viewBox="0 0 100 30" preserveAspectRatio="none">
                      {/* Grid guidelines */}
                      <line x1="0" y1="10" x2="100" y2="10" stroke="#e2e8f0" strokeDasharray="1 1" strokeWidth="0.1" />
                      <line x1="0" y1="20" x2="100" y2="20" stroke="#e2e8f0" strokeDasharray="1 1" strokeWidth="0.1" />
                      {/* Graph path line */}
                      <path d="M 0 25 L 20 20 L 40 22 L 60 14 L 80 8 L 100 5" fill="none" stroke="#2563eb" strokeWidth="0.8" className="animate-pulse" />
                      <path d="M 0 25 L 20 20 L 40 22 L 60 14 L 80 8 L 100 5 L 100 30 L 0 30 Z" fill="url(#blue-gradient)" opacity="0.1" />
                      {/* Nodes mapping items */}
                      <circle cx="20" cy="20" r="1.2" fill="#2563eb" />
                      <circle cx="40" cy="22" r="1.2" fill="#2563eb" />
                      <circle cx="60" cy="14" r="1.2" fill="#7c3aed" />
                      <circle cx="80" cy="8" r="1.2" fill="#06b6d4" />
                      <circle cx="100" cy="5" r="1.2" fill="#10b981" />

                      <defs>
                        <linearGradient id="blue-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#2563eb" />
                          <stop offset="100%" stopColor="transparent" />
                        </linearGradient>
                      </defs>
                    </svg>
                    
                    {/* Labels below */}
                    <div className="flex justify-between text-[9px] font-mono text-slate-400 pt-1 border-t border-slate-100 dark:border-slate-800">
                      <span>Sem 1 (GPA 3.0)</span>
                      <span>Sem 2 (GPA 3.25)</span>
                      <span>Sem 3 (GPA 3.6)</span>
                      <span>Sem 4 (GP 3.82)</span>
                      <span>Sem 5 (Target 4.0)</span>
                    </div>
                  </div>
                </div>

                {/* Visual Chart 2: Grade distribution histograms */}
                <div className="p-5 bg-white rounded-2xl border border-slate-200/50 dark:bg-slate-900/60 dark:border-slate-800 shadow-sm space-y-4">
                  <div className="flex justify-between items-center bg-slate-50 p-2 rounded-xl dark:bg-slate-800/40">
                    <h3 className="text-xs font-bold text-slate-800 dark:text-slate-300 flex items-center gap-1.5">
                      <Award size={14} className="text-indigo-500" />
                      Current Semester Grades Distribution Map
                    </h3>
                    <span className="text-[10px] font-mono text-slate-400">Sample clearance index</span>
                  </div>

                  <div className="flex items-end justify-between h-44 w-full p-4 bg-slate-50/30 rounded-xl dark:bg-slate-800/20">
                    {/* Bar 1 */}
                    <div className="flex flex-col items-center gap-2 flex-1">
                      <div className="text-[10px] font-mono font-bold text-slate-500">42%</div>
                      <div className="w-8 bg-blue-500 rounded-t-lg transition-all duration-1000 dark:bg-blue-600" style={{ height: '70px' }} />
                      <span className="text-[10px] font-bold font-mono">Grade O</span>
                    </div>
                    {/* Bar 2 */}
                    <div className="flex flex-col items-center gap-2 flex-1">
                      <div className="text-[10px] font-mono font-bold text-slate-500">28%</div>
                      <div className="w-8 bg-violet-500 rounded-t-lg transition-all duration-1000 dark:bg-violet-600" style={{ height: '48px' }} />
                      <span className="text-[10px] font-bold font-mono">Grade A+</span>
                    </div>
                    {/* Bar 3 */}
                    <div className="flex flex-col items-center gap-2 flex-1">
                      <div className="text-[10px] font-mono font-bold text-slate-500">18%</div>
                      <div className="w-8 bg-cyan-500 rounded-t-lg transition-all duration-1000 dark:bg-cyan-600" style={{ height: '32px' }} />
                      <span className="text-[10px] font-bold font-mono">Grade A</span>
                    </div>
                    {/* Bar 4 */}
                    <div className="flex flex-col items-center gap-2 flex-1">
                      <div className="text-[10px] font-mono font-bold text-slate-500">9%</div>
                      <div className="w-8 bg-amber-500 rounded-t-lg transition-all duration-1000 dark:bg-amber-600" style={{ height: '18px' }} />
                      <span className="text-[10px] font-bold font-mono">Grade B+</span>
                    </div>
                    {/* Bar 5 */}
                    <div className="flex flex-col items-center gap-2 flex-1">
                      <div className="text-[10px] font-mono font-bold text-slate-500">3%</div>
                      <div className="w-8 bg-red-500 rounded-t-lg transition-all duration-1000 dark:bg-red-600" style={{ height: '8px' }} />
                      <span className="text-[10px] font-bold font-mono">Grade RA</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* QUICK RECENT ACTIONS logs feed */}
              <div id="dashboard-recent-actions" className="rounded-2xl border border-slate-200/50 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <h3 className="text-xs font-bold text-slate-800 dark:text-slate-300 mb-3 border-b border-slate-100 pb-2 dark:border-slate-800">Recent Campus Action Stream</h3>
                <div className="space-y-3.5 text-xs text-slate-700 dark:text-slate-200">
                  <div className="flex items-start gap-3">
                    <div className="h-5 w-5 rounded-full bg-blue-100 dark:bg-blue-950 flex items-center justify-center text-blue-600 text-[10px]">⚙️</div>
                    <div>
                      <p className="font-semibold">Student "Marcus Aurelius" initiated AI Diagnostics analysis.</p>
                      <span className="text-[10px] text-slate-400 font-mono mt-0.5 block">2 minutes ago</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="h-5 w-5 rounded-full bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center text-emerald-600 text-[10px]">✔️</div>
                    <div>
                      <p className="font-semibold">Bulk lecture occupancy registered in DB storage for Analysis of Algorithms.</p>
                      <span className="text-[10px] text-slate-400 font-mono mt-0.5 block">1 hour ago</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="h-5 w-5 rounded-full bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center text-indigo-600 text-[10px]">📝</div>
                    <div>
                      <p className="font-semibold">Dr. Elizabeth Blackwell published continuous evaluation grades for Machine Learning.</p>
                      <span className="text-[10px] text-slate-400 font-mono mt-0.5 block">1 day ago</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}


          {/* =======================================
              2. STUDENT REGISTRY MODULE (Add/edit/detailed profiles)
              ======================================= */}
          {activeTab === 'students' && (
            <div id="tab-view-students" className="space-y-6 animate-fadeIn">
              
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold">University Students Registries</h2>
                  <p className="text-xs text-slate-400">Perform deep queries, configure credentials, or edit active student profiles.</p>
                </div>
                
                {role === 'Admin' && (
                  <button
                    onClick={() => {
                      setStudentFormInput({
                        firstName: "", lastName: "", gender: "Male", dateOfBirth: "2005-01-01",
                        email: "", phone: "", address: "", departmentId: "dept-cse", year: 1, semester: 1,
                        parentName: "", parentContact: "", bloodGroup: "O+"
                      });
                      setEditingStudentId(null);
                      setStudentFormOpen(true);
                    }}
                    className="h-10 px-4 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-1.5 transition-all shadow shadow-blue-500/20 hover:scale-102 active:scale-98"
                  >
                    <Plus size={14} /> Add Student Record
                  </button>
                )}
              </div>

              {/* Form popup modal */}
              {studentFormOpen && (
                <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900 space-y-4">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                    {editingStudentId ? '✎ Edit Student Profile Registries' : '★ Structure New Student Registrar Profile'}
                  </h3>
                  
                  <form onSubmit={handleSaveStudent} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">First Legal Name</label>
                      <input
                        type="text"
                        required
                        value={studentFormInput.firstName}
                        onChange={(e) => setStudentFormInput({ ...studentFormInput, firstName: e.target.value })}
                        className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs dark:bg-slate-800 dark:border-slate-700"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Last Legal Name</label>
                      <input
                        type="text"
                        required
                        value={studentFormInput.lastName}
                        onChange={(e) => setStudentFormInput({ ...studentFormInput, lastName: e.target.value })}
                        className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs dark:bg-slate-800 dark:border-slate-700"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Institutional Email</label>
                      <input
                        type="email"
                        required
                        value={studentFormInput.email}
                        onChange={(e) => setStudentFormInput({ ...studentFormInput, email: e.target.value })}
                        className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs dark:bg-slate-800 dark:border-slate-700"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Phone Coordinate</label>
                      <input
                        type="tel"
                        value={studentFormInput.phone}
                        onChange={(e) => setStudentFormInput({ ...studentFormInput, phone: e.target.value })}
                        className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs dark:bg-slate-800 dark:border-slate-700"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Department</label>
                      <select
                        value={studentFormInput.departmentId}
                        onChange={(e) => setStudentFormInput({ ...studentFormInput, departmentId: e.target.value })}
                        className="w-full rounded-lg border border-slate-200 p-2 text-xs dark:bg-slate-800 dark:border-slate-700"
                      >
                        {departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Gender</label>
                      <select
                        value={studentFormInput.gender}
                        onChange={(e) => setStudentFormInput({ ...studentFormInput, gender: e.target.value as any })}
                        className="w-full rounded-lg border border-slate-200 p-2 text-xs dark:bg-slate-800 dark:border-slate-700"
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Academic Year</label>
                      <input
                        type="number"
                        min="1" max="4"
                        value={studentFormInput.year}
                        onChange={(e) => setStudentFormInput({ ...studentFormInput, year: Number(e.target.value) })}
                        className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs dark:bg-slate-800 dark:border-slate-700"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Semester Index</label>
                      <input
                        type="number"
                        min="1" max="8"
                        value={studentFormInput.semester}
                        onChange={(e) => setStudentFormInput({ ...studentFormInput, semester: Number(e.target.value) })}
                        className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs dark:bg-slate-800 dark:border-slate-700"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Parent & Guardian Name</label>
                      <input
                        type="text"
                        value={studentFormInput.parentName}
                        onChange={(e) => setStudentFormInput({ ...studentFormInput, parentName: e.target.value })}
                        className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs dark:bg-slate-800 dark:border-slate-700"
                      />
                    </div>
                    <div className="md:col-span-3 flex justify-end gap-2.5">
                      <button 
                        type="button" 
                        onClick={() => setStudentFormOpen(false)} 
                        className="px-4 py-2 text-xs font-semibold text-slate-500 hover:underline"
                      >
                        Cancel
                      </button>
                      <button 
                        type="submit" 
                        className="px-4 py-2 bg-blue-600 font-bold text-xs text-white rounded-lg"
                      >
                        Commit Schema Updates
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Students data table */}
              <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead className="bg-slate-50 text-slate-500 border-b border-slate-100 font-bold uppercase dark:bg-slate-800 dark:border-slate-800">
                      <tr>
                        <th className="px-6 py-4">Register Number</th>
                        <th className="px-6 py-4">Student Name</th>
                        <th className="px-6 py-4">Department</th>
                        <th className="px-6 py-4">Class Year</th>
                        <th className="px-6 py-4">Email Coordinates</th>
                        {role === 'Admin' && <th className="px-6 py-4 text-right">Actions</th>}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
                      {filteredStudents.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="px-6 py-12 text-center text-slate-400">Zero matching logs found. Try clear filters.</td>
                        </tr>
                      ) : (
                        filteredStudents.map((stud) => (
                          <tr 
                            key={stud.id} 
                            onClick={() => setSelectedStudentForProfile(stud)}
                            className="hover:bg-slate-50/50 cursor-pointer dark:hover:bg-slate-800/20"
                          >
                            <td className="px-6 py-3.5 font-mono font-bold text-blue-600 dark:text-blue-400">{stud.registerNumber}</td>
                            <td className="px-6 py-3.5 font-semibold text-slate-900 dark:text-slate-100">{stud.firstName} {stud.lastName}</td>
                            <td className="px-6 py-3.5">CSE (Computer Science)</td>
                            <td className="px-6 py-3.5 font-medium">Year {stud.year} (Sem {stud.semester})</td>
                            <td className="px-6 py-3.5">{stud.email}</td>
                            {role === 'Admin' && (
                              <td className="px-6 py-3.5 text-right space-x-2" onClick={(e) => e.stopPropagation()}>
                                <button
                                  onClick={() => {
                                    setStudentFormInput(stud);
                                    setEditingStudentId(stud.id);
                                    setStudentFormOpen(true);
                                  }}
                                  className="h-8 w-8 inline-flex items-center justify-center rounded-lg border bg-slate-50 text-slate-500 hover:text-slate-700 dark:bg-slate-800"
                                >
                                  <Edit2 size={13} />
                                </button>
                                <button
                                  onClick={async () => {
                                    if (confirm("Confirm student ledger termination?")) {
                                      await fetch(`/api/students/${stud.id}`, { method: 'DELETE' });
                                      setSyncTrigger(prev => prev + 1);
                                      dispatchToast("Student registar drop completed.");
                                    }
                                  }}
                                  className="h-8 w-8 inline-flex items-center justify-center rounded-lg border border-red-100 bg-red-50 text-red-500 hover:bg-red-100"
                                >
                                  <Trash2 size={13} />
                                </button>
                              </td>
                            )}
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Detailed profiles Display modal panel on card click */}
              {selectedStudentForProfile && (
                <div id="student-deep-profile" className="p-6 rounded-2xl border border-blue-500/20 bg-blue-50/5 dark:bg-slate-950/20 space-y-4">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-2.5">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-blue-500">
                      🧑 Clear student profile audit scorecard: {selectedStudentForProfile.firstName}
                    </h3>
                    <button 
                      onClick={() => setSelectedStudentForProfile(null)} 
                      className="text-xs text-slate-400 hover:text-slate-600 font-bold"
                    >
                      [ Close Profile ]
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
                    <div className="flex flex-col items-center p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200/50">
                      <img 
                        src={selectedStudentForProfile.photo || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150"} 
                        alt="student-avatar" 
                        className="h-20 w-20 rounded-2xl object-cover ring-2 ring-blue-500/10 shadow"
                      />
                      <h4 className="mt-2.5 font-bold text-slate-800 dark:text-slate-200">
                        {selectedStudentForProfile.firstName} {selectedStudentForProfile.lastName}
                      </h4>
                      <span className="text-[10px] font-mono text-slate-400 mt-0.5">{selectedStudentForProfile.registerNumber}</span>
                    </div>

                    <div className="space-y-2 bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200/50">
                      <h4 className="font-bold text-slate-700 dark:text-slate-300">Permanent Parent & Medical Clearance</h4>
                      <p><strong>Primary Guardian Name:</strong> {selectedStudentForProfile.parentName || 'Antoninus Pius'}</p>
                      <p><strong>Contact Hotline:</strong> {selectedStudentForProfile.parentContact || '+1 (555) 012-3490'}</p>
                      <p><strong>Physiology Blood Class:</strong> <span className="text-red-500 font-bold">{selectedStudentForProfile.bloodGroup || 'O+'}</span></p>
                    </div>

                    <div className="space-y-2 bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200/50">
                      <h4 className="font-bold text-slate-700 dark:text-slate-300">Semester 5 Grade performance indices</h4>
                      <p><strong>Calculated GPA trajectory:</strong> <span className="font-mono font-bold text-blue-600 dark:text-blue-400">
                        {getSelectedStudentGPAStats(selectedStudentForProfile.id).gpa}
                      </span></p>
                      <p><strong>Current CGPA track:</strong> <span className="font-mono font-bold text-indigo-500">
                        {getSelectedStudentGPAStats(selectedStudentForProfile.id).cgpa}
                      </span></p>
                    </div>
                  </div>
                </div>
              )}

            </div>
          )}

          {/* =======================================
              3. STUDENT PROFILE FOR LOGGED IN STUDENT CLEARANCES
              ======================================= */}
          {activeTab === 'students-profile' && session.studentId && (
            <div id="tab-student-profile-personal" className="space-y-6">
              <div className="rounded-3xl bg-white p-6 border border-slate-200/60 dark:bg-slate-950/20 dark:border-slate-800 flex flex-col md:flex-row gap-6">
                <img 
                  src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150" 
                  alt="student-user"
                  className="h-28 w-28 rounded-2xl object-cover ring-4 ring-blue-500/10 shadow" 
                />
                
                <div className="space-y-1.5 flex-1">
                  <span className="text-[10px] bg-blue-100 text-blue-600 font-bold font-mono px-2 py-0.5 rounded">Active Registries Profile</span>
                  <h3 className="text-xl font-bold font-sans">Marcus Aurelius (LUM-2023-CSE001)</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">department: Computer Science & Engineering | Semester index: 5</p>
                  
                  <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                    <div className="p-3 bg-slate-50 rounded-xl dark:bg-slate-800/40 text-xs">
                      <span className="text-slate-400 block pb-1">Lecture Performance:</span>
                      <strong className="text-emerald-500">85.0% Compliance</strong>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-xl dark:bg-slate-800/40 text-xs">
                      <span className="text-slate-400 block pb-1">My CGPA:</span>
                      <strong className="text-indigo-500">3.65 / 4.00 Scale</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}


          {/* =======================================
              4. FACULTY DIRECTORY MODULE
              ======================================= */}
          {activeTab === 'faculty' && (
            <div id="tab-view-faculty" className="space-y-4">
              <div>
                <h2 className="text-lg font-bold">University Expert Faculty Directory</h2>
                <p className="text-xs text-slate-400">Assigned professors, Ph.D. directories, designation paths, and qualifications clearance rosters.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {filteredFaculty.map((fac) => (
                  <div key={fac.id} className="rounded-2xl border border-slate-200/60 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/60 space-y-4 flex gap-4">
                    <img 
                      src={fac.photo || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150"} 
                      alt="faculty-avatar" 
                      className="h-14 w-14 rounded-xl object-cover border" 
                    />
                    
                    <div className="space-y-1 text-xs">
                      <h4 className="font-bold text-sm text-slate-800 dark:text-slate-100 leading-none">{fac.facultyName}</h4>
                      <span className="text-[10px] font-semibold text-indigo-600 block">{fac.designation} ({fac.qualification.split(' ')[0]})</span>
                      <p className="text-slate-400">Department: Computer Science</p>
                      <p className="pt-1.5 font-mono text-slate-500">{fac.email}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}


          {/* =======================================
              5. DEPARTMENTS PANEL
              ======================================= */}
          {activeTab === 'departments' && (
            <div id="tab-view-departments" className="space-y-4">
              <div>
                <h2 className="text-lg font-bold font-sans">Active University Departments</h2>
                <p className="text-xs text-slate-400 font-medium">Clearance codes, Head of Departments (HOD) lists, and specific curriculum divisions.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {departments.map((dept) => (
                  <div key={dept.id} className="rounded-2xl border border-slate-200/50 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 flex flex-col justify-between min-h-[160px]">
                    <div className="space-y-1 text-xs">
                      <span className="rounded bg-indigo-50 px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-indigo-700 dark:bg-indigo-950/45 dark:text-indigo-400">
                        {dept.code} DIVISION
                      </span>
                      <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100 pt-1.5 leading-snug">{dept.name}</h4>
                      <p className="text-slate-500 dark:text-slate-430 leading-snug pt-1">{dept.description}</p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800 mt-4 flex justify-between text-[11px] items-center">
                      <span className="text-slate-400">Current HOD:</span>
                      <strong className="text-slate-700 dark:text-slate-300">{dept.hodName}</strong>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}


          {/* =======================================
              6. COURSE CATALOG MODULE
              ======================================= */}
          {activeTab === 'courses' && (
            <div id="tab-view-courses" className="space-y-4">
              <div>
                <h2 className="text-lg font-bold font-sans">Institutional Course catalogs</h2>
                <p className="text-xs text-slate-400 font-medium">Syllabus registry tracking continuous credits ratios and assign faculty mappings.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {filteredCourses.map((crs) => {
                  const assignedProf = faculty.find(f => f.id === crs.facultyId);
                  return (
                    <div key={crs.id} className="rounded-2xl border border-slate-200/50 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/60 flex flex-col justify-between min-h-[180px]">
                      <div className="space-y-1.5 text-xs">
                        <div className="flex justify-between items-center">
                          <code className="text-[10px] bg-slate-50 dark:bg-slate-800 border px-2 py-0.5 font-bold font-mono text-slate-600 dark:text-slate-400">
                            {crs.courseCode}
                          </code>
                          <span className="text-[10px] font-bold text-emerald-600">{crs.credits} Credits Scale</span>
                        </div>
                        <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">{crs.courseName}</h4>
                        <p className="text-slate-400 leading-relaxed text-[11px]">{crs.description}</p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-between text-[11px]">
                        <span className="text-slate-400">Instructed Expert:</span>
                        <strong className="text-indigo-600 dark:text-indigo-400">{assignedProf ? assignedProf.facultyName : 'Prof. Alan Turing'}</strong>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}


          {/* =======================================
              7. ATTENDANCE REGISTER MODULE (Bulk Present/Absent Toggle Entry)
              ======================================= */}
          {activeTab === 'attendance' && (
            <div id="tab-view-attendance" className="space-y-6">
              
              <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3.5 dark:border-slate-800">
                  <div>
                    <h3 className="text-sm font-bold">Class Dispatch & Attendance Registry</h3>
                    <p className="text-xs text-slate-400">Toggle bulk states across campus student registers and post records instantly.</p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <select
                      value={attendanceCourseId}
                      onChange={(e) => setAttendanceCourseId(e.target.value)}
                      className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                    >
                      {courses.map(c => <option key={c.id} value={c.id}>{c.courseName} ({c.courseCode})</option>)}
                    </select>

                    <input
                      type="date"
                      value={attendanceDate}
                      onChange={(e) => setAttendanceDate(e.target.value)}
                      className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                    />
                  </div>
                </div>

                {/* Bulk entry table */}
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs text-slate-700">
                    <thead className="bg-slate-50 dark:bg-slate-800/50 font-bold uppercase text-[10px]">
                      <tr>
                        <th className="px-6 py-3">Register Code</th>
                        <th className="px-6 py-3">Student Candidate Name</th>
                        <th className="px-6 py-3 text-center">Status Action Clearance</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/30">
                      {students.map((st) => {
                        const currentStatus = attendanceBulkList[st.id] || 'Present';
                        return (
                          <tr key={st.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/10">
                            <td className="px-6 py-3 font-mono font-bold text-blue-600 dark:text-blue-400">{st.registerNumber}</td>
                            <td className="px-6 py-3 font-semibold text-slate-900 dark:text-slate-100">{st.firstName} {st.lastName}</td>
                            <td className="px-6 py-3 text-center">
                              <div className="inline-flex rounded-lg border border-slate-200/80 p-0.5 bg-slate-50 dark:border-slate-800 dark:bg-slate-805">
                                <button
                                  type="button"
                                  onClick={() => setAttendanceBulkList({ ...attendanceBulkList, [st.id]: 'Present' })}
                                  className={`rounded-md px-3.5 py-1 text-xs font-bold transition-all ${
                                    currentStatus === 'Present'
                                      ? 'bg-emerald-500 text-white shadow shadow-emerald-500/15'
                                      : 'text-slate-500 hover:text-slate-900 dark:text-slate-400'
                                  }`}
                                >
                                  Present
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setAttendanceBulkList({ ...attendanceBulkList, [st.id]: 'Absent' })}
                                  className={`rounded-md px-3.5 py-1 text-xs font-bold transition-all ${
                                    currentStatus === 'Absent'
                                      ? 'bg-red-500 text-white shadow shadow-red-500/15'
                                      : 'text-slate-500 hover:text-slate-900 dark:text-slate-400'
                                  }`}
                                >
                                  Absent
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <div className="flex justify-end pt-4 border-t border-slate-100 dark:border-slate-800/60">
                  <button
                    onClick={submitBulkAttendanceLog}
                    className="h-10 px-5 rounded-xl font-bold text-xs bg-blue-600 hover:bg-blue-700 text-white transition-all shadow shadow-blue-500/10 flex items-center gap-1.5"
                  >
                    <UserCheck size={14} /> Save Day's Lecture Registers
                  </button>
                </div>
              </div>

            </div>
          )}


          {/* =======================================
              8. GRADES & MARKS (Scorebook allocations)
              ======================================= */}
          {activeTab === 'marks' && (
            <div id="tab-view-marks" className="space-y-6">

              {/* Layout splits */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Score inputs form */}
                {role !== 'Student' && (
                  <div className="lg:col-span-1 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 self-start space-y-4">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                      ★ Allocate New Gradebook Record
                    </h3>

                    <form onSubmit={handleSaveGrade} className="space-y-3.5 text-xs">
                      <div>
                        <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Choose Student</label>
                        <select
                          value={gradeStudentId}
                          onChange={(e) => setGradeStudentId(e.target.value)}
                          className="w-full rounded-lg border border-slate-200 p-2.5 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200"
                        >
                          {students.map(s => <option key={s.id} value={s.id}>{s.firstName} {s.lastName} ({s.registerNumber})</option>)}
                        </select>
                      </div>

                      <div>
                        <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Choose Course</label>
                        <select
                          value={gradeCourseId}
                          onChange={(e) => setGradeCourseId(e.target.value)}
                          className="w-full rounded-lg border border-slate-200 p-2.5 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200"
                        >
                          {courses.map(c => <option key={c.id} value={c.id}>{c.courseName} ({c.courseCode})</option>)}
                        </select>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Internal (Max 20)</label>
                          <input
                            type="number"
                            min="0" max="20"
                            value={gradeInternal}
                            onChange={(e) => setGradeInternal(Number(e.target.value))}
                            className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs dark:bg-slate-800 dark:border-slate-700"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Assignments (Max 20)</label>
                          <input
                            type="number"
                            min="0" max="20"
                            value={gradeAsgn}
                            onChange={(e) => setGradeAsgn(Number(e.target.value))}
                            className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs dark:bg-slate-800 dark:border-slate-700"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Practical (Max 20)</label>
                          <input
                            type="number"
                            min="0" max="20"
                            value={gradePrac}
                            onChange={(e) => setGradePrac(Number(e.target.value))}
                            className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs dark:bg-slate-800 dark:border-slate-700"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Semester Exam (Max 40)</label>
                          <input
                            type="number"
                            min="0" max="40"
                            value={gradeSem}
                            onChange={(e) => setGradeSem(Number(e.target.value))}
                            className="w-full h-9 rounded-lg border border-slate-200 px-3 text-xs dark:bg-slate-800 dark:border-slate-700"
                          />
                        </div>
                      </div>

                      <div className="p-3 bg-slate-50 border rounded-xl font-medium flex justify-between dark:bg-slate-800 dark:border-slate-800">
                        <span>Calculated Total:</span>
                        <strong className="text-blue-600 dark:text-blue-400">{gradeInternal + gradeAsgn + gradePrac + gradeSem} / 100</strong>
                      </div>

                      <button
                        type="submit"
                        className="w-full h-10 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs"
                      >
                        Publish Student Grade
                      </button>
                    </form>
                  </div>
                )}

                {/* Scorebook display registry table */}
                <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 overflow-hidden self-start">
                  <div className="p-4 border-b border-slate-100 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-800">
                    <h3 className="text-xs font-bold uppercase text-slate-500">Class Gradebook Records (GPA index calculations)</h3>
                  </div>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-slate-50 font-bold uppercase text-slate-400 border-b border-slate-100 dark:bg-slate-800 dark:border-slate-800">
                        <tr>
                          <th className="px-6 py-3">Student Name</th>
                          <th className="px-6 py-3">Course Code</th>
                          <th className="px-6 py-3 text-center">IA (20)</th>
                          <th className="px-6 py-3 text-center">Asgn (20)</th>
                          <th className="px-6 py-3 text-center">Practical (20)</th>
                          <th className="px-6 py-3 text-center">End Term (40)</th>
                          <th className="px-6 py-3 text-center">Total (100)</th>
                          <th className="px-6 py-3 text-center">Grade Issued</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800/30">
                        {marks.map((m) => {
                          const stdName = students.find(s => s.id === m.studentId);
                          const crsInfo = courses.find(c => c.id === m.courseId);
                          return (
                            <tr key={m.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/10">
                              <td className="px-6 py-3.5 font-semibold text-slate-900 dark:text-slate-100">
                                {stdName ? `${stdName.firstName} ${stdName.lastName}` : 'Marcus Aurelius'}
                              </td>
                              <td className="px-6 py-3.5 font-mono font-bold text-indigo-600 dark:text-indigo-400">
                                {crsInfo ? crsInfo.courseCode : 'CS101'}
                              </td>
                              <td className="px-6 py-3 text-center">{m.internalMarks}</td>
                              <td className="px-6 py-3 text-center">{m.assignmentMarks}</td>
                              <td className="px-6 py-3 text-center">{m.practicalMarks}</td>
                              <td className="px-6 py-3 text-center">{m.semesterMarks}</td>
                              <td className="px-6 py-3 text-center font-bold">{m.totalMarks}</td>
                              <td className="px-6 py-3 text-center">
                                <span className={`rounded-md px-2.5 py-1 text-[10px] font-bold uppercase ${
                                  m.grade === 'O' ? 'bg-emerald-500/10 text-emerald-600' :
                                  m.grade === 'A+' ? 'bg-blue-500/10 text-blue-600' :
                                  m.grade === 'A' ? 'bg-cyan-500/10 text-cyan-600' :
                                  m.grade === 'B' ? 'bg-amber-500/10 text-amber-600' :
                                  'bg-red-500/10 text-red-600'
                                }`}>
                                  {m.grade}
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>

            </div>
          )}


          {/* =======================================
              9. TIMETABLES & SCHEDULE MODULE
              ======================================= */}
          {activeTab === 'schedule' && (
            <div id="tab-view-schedule" className="space-y-4">
              <div>
                <h2 className="text-lg font-bold font-sans">Campus Weekly Timetable Schedule</h2>
                <p className="text-xs text-slate-400 font-medium">Lecture hour distributions map, room codes, and faculty references.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs min-w-[600px]">
                    <thead className="bg-slate-50 dark:bg-slate-800/60 font-bold uppercase text-[10px]">
                      <tr>
                        <th className="px-6 py-3.5 border-r dark:border-slate-800 w-32">Day Grid</th>
                        <th className="px-6 py-3.5">09:00 AM - 10:00 AM</th>
                        <th className="px-6 py-3.5">10:00 AM - 11:00 AM</th>
                        <th className="px-6 py-3.5">11:15 AM - 12:15 PM</th>
                        <th className="px-6 py-3.5">01:00 PM - 02:00 PM</th>
                        <th className="px-6 py-3.5">02:00 PM - 03:00 PM</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/40">
                      {(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] as const).map((day) => {
                        const dayPeriods = timetable.filter(t => t.day === day);
                        return (
                          <tr key={day} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/10">
                            <td className="px-6 py-4 font-bold border-r dark:border-slate-800 bg-slate-50/20">{day}</td>
                            
                            {/* Render matching slots or empty blocks */}
                            {["09:00 AM - 10:00 AM", "10:00 AM - 11:00 AM", "11:15 AM - 12:15 PM", "01:00 PM - 02:00 PM", "02:00 PM - 03:00 PM"].map((slot) => {
                              const match = dayPeriods.find(dp => dp.timeSlot === slot);
                              const crsName = match ? courses.find(c => c.id === match.courseId) : null;
                              return (
                                <td key={slot} className="px-6 py-4">
                                  {match ? (
                                    <div className="p-2.5 rounded-xl border border-blue-500/10 bg-blue-50/15 text-xs text-slate-700 leading-tight dark:bg-blue-950/25 dark:border-slate-800">
                                      <strong className="text-blue-600 block dark:text-blue-400 font-mono">{crsName ? crsName.courseCode : 'CS101'}</strong>
                                      <span className="font-semibold block text-slate-800 dark:text-slate-200 mt-0.5">{crsName ? crsName.courseName.substring(0, 18) + '...' : 'Algorithms'}</span>
                                      <span className="text-[10px] text-slate-400 block font-mono mt-1">🏟️ {match.room}</span>
                                    </div>
                                  ) : (
                                    <span className="text-[11px] text-slate-400 italic">Study Hours</span>
                                  )}
                                </td>
                              );
                            })}

                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}


          {/* =======================================
              10. ASSIGNMENTS PORTAL
              ======================================= */}
          {activeTab === 'assignments' && (
            <div id="tab-view-assignments" className="space-y-6">
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Assignments List */}
                <div className="lg:col-span-1 space-y-4">
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-3 block">
                      Active Term Assignments
                    </h3>

                    <div className="space-y-3">
                      {assignments.map((asgn) => {
                        const crs = courses.find(c => c.id === asgn.courseId);
                        const isSelected = selectedAssignmentId === asgn.id;
                        return (
                          <div
                            key={asgn.id}
                            onClick={() => setSelectedAssignmentId(asgn.id)}
                            className={`p-3.5 rounded-xl border text-xs cursor-pointer transition-all ${
                              isSelected
                                ? 'border-blue-500 bg-blue-50/10 dark:bg-blue-950/20'
                                : 'border-slate-100 hover:border-slate-200 dark:border-slate-800'
                            }`}
                          >
                            <div className="flex justify-between font-mono text-[10px] text-slate-400">
                              <span>Code: {crs ? crs.courseCode : 'CS101'}</span>
                              <span className="font-bold">Max: {asgn.maxMarks}</span>
                            </div>
                            <h4 className="mt-1.5 font-bold text-slate-800 dark:text-slate-100">{asgn.title}</h4>
                            <div className="mt-3 flex justify-between items-center text-[10px]">
                              <span className="text-red-500 font-medium">Due: {asgn.dueDate}</span>
                              <span className={`px-2 py-0.5 rounded font-bold uppercase ${
                                asgn.status === 'Graded' ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950/40' :
                                asgn.status === 'Submitted' ? 'bg-blue-100 text-blue-600 dark:bg-blue-950/40' :
                                'bg-amber-100 text-amber-600'
                              }`}>
                                {asgn.status}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Assignment detail submission block */}
                <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 space-y-4">
                  {(() => {
                    const activeAsgn = assignments.find(a => a.id === selectedAssignmentId);
                    if (!activeAsgn) return <p className="text-slate-400">Choose an assignment to begin evaluation.</p>;
                    const crsInfo = courses.find(c => c.id === activeAsgn.courseId);
                    return (
                      <div className="space-y-4 text-xs">
                        <div className="border-b border-slate-100 pb-3 dark:border-slate-800">
                          <code className="text-xs bg-slate-50 px-2 py-0.5 border font-mono font-bold dark:bg-slate-800 dark:border-slate-800 text-slate-600">
                            {crsInfo ? crsInfo.courseName : 'Analysis of Algorithms'}
                          </code>
                          <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 mt-2">{activeAsgn.title}</h3>
                          <p className="mt-1.5 text-slate-500 leading-relaxed text-[11px]">{activeAsgn.description}</p>
                        </div>

                        {/* Submission panel for Students */}
                        {role === 'Student' && (
                          <div className="p-4 rounded-xl border border-dashed border-blue-500/20 bg-blue-50/5 text-xs space-y-3.5">
                            <h4 className="font-bold text-blue-600 flex items-center gap-1"><Inbox size={13} /> Submit Assignment File</h4>
                            
                            <div className="flex items-center gap-3">
                              <label className="h-10 px-4 rounded-xl border border-slate-200 bg-white font-bold flex items-center justify-center cursor-pointer transition-all hover:bg-slate-50">
                                📁 Choose ZIP / Notebook File
                                <input
                                  type="file"
                                  className="hidden"
                                  onChange={(e) => {
                                    if (e.target.files?.[0]) {
                                      setSubmittingAsgnFile(e.target.files[0]);
                                      setIsAsgnUploaded(false);
                                    }
                                  }}
                                />
                              </label>
                              <span className="font-mono text-slate-400">{submittingAsgnFile ? submittingAsgnFile.name : 'No file selected'}</span>
                            </div>

                            {submittingAsgnFile && (
                              <button
                                onClick={() => {
                                  setIsAsgnUploaded(true);
                                  dispatchToast("Simulated upload successful. Submission receipts logged.");
                                }}
                                className="h-9 px-4 rounded-lg bg-blue-600 text-white font-bold"
                              >
                                Commit Submission Upload
                              </button>
                            )}

                            {isAsgnUploaded && (
                              <div className="flex items-center gap-2 text-emerald-600 font-bold">
                                <CheckCircle2 size={14} /> Submission recorded securely. Timestamp: {new Date().toLocaleTimeString()}
                              </div>
                            )}

                          </div>
                        )}

                        {/* Grading metrics if available */}
                        {activeAsgn.studentSubmission && (
                          <div className="p-4 rounded-xl border bg-slate-50/50 dark:bg-slate-800 space-y-2">
                            <h4 className="font-bold text-slate-700 dark:text-slate-200">Submission Details & Faculty Evaluator</h4>
                            <p><strong>Artifact file:</strong> <code className="font-mono">{activeAsgn.studentSubmission.fileName}</code> ({activeAsgn.studentSubmission.fileSize})</p>
                            <p><strong>Evaluation Status:</strong> {activeAsgn.studentSubmission.gradeReceived ? (
                              <span className="font-bold text-emerald-600 font-mono">Graded: {activeAsgn.studentSubmission.gradeReceived} / {activeAsgn.maxMarks}</span>
                            ) : (
                              <span className="text-amber-500">Awaiting grade placement.</span>
                            )}</p>
                            {activeAsgn.studentSubmission.feedback && (
                              <p className="border-t border-slate-200/50 pt-2 text-slate-500 italic mt-2.5">
                                "Feedback: {activeAsgn.studentSubmission.feedback}"
                              </p>
                            )}
                          </div>
                        )}

                      </div>
                    );
                  })()}
                </div>

              </div>

            </div>
          )}


          {/* =======================================
              11. REPORTS EXPORTER (Excel, print overlays)
              ======================================= */}
          {activeTab === 'reports' && (
            <div id="tab-view-reports" className="space-y-6">
              
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold">University Report Generation Center</h2>
                  <p className="text-xs text-slate-400">Generate high-fidelity academic transcript records, attendance reports, and department analysis metrics sheets.</p>
                </div>

                <button
                  onClick={() => {
                    fetch("/api/reports/generate", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ title: "CSE Sem-5 Transcripts", type: "Academic Transcript", format: "PDF" })
                    }).then(() => {
                      setSyncTrigger(prev => prev + 1);
                      dispatchToast("structured report generated successfully on registrar core.");
                    });
                  }}
                  className="h-10 px-4 rounded-xl bg-blue-640 hover:bg-blue-700 text-white font-bold text-xs"
                >
                  Generate Transcript Sheet
                </button>
              </div>

              {/* Reports list */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {reports.map((rep) => (
                  <div key={rep.id} className="rounded-2xl border border-slate-200/50 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 flex flex-col justify-between min-h-[145px]">
                    <div className="space-y-1.5 text-xs">
                      <div className="flex justify-between font-mono text-[9px]">
                        <span className="text-slate-400">CREATED: {rep.dateCreated}</span>
                        <span className="font-bold text-blue-600">{rep.format}</span>
                      </div>
                      <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">{rep.title}</h4>
                      <p className="text-slate-400 font-mono">Size metrics: {rep.size}</p>
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-2 text-xs">
                      <button
                        onClick={() => downloadSimulatedReport(rep)}
                        className="h-9 px-3.5 border hover:bg-slate-50 text-slate-600 rounded-lg font-medium flex items-center gap-1 dark:hover:bg-slate-800 dark:text-slate-300"
                      >
                        <Printer size={13} /> Print
                      </button>
                      <button
                        onClick={() => downloadSimulatedReport(rep)}
                        className="h-9 px-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold flex items-center gap-1 shadow-sm shadow-blue-500/10"
                      >
                        <Download size={13} /> Export
                      </button>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}


          {/* =======================================
              12. LIVE SYSTEM ALERTS HUB
              ======================================= */}
          {activeTab === 'notifications' && (
            <div id="tab-view-notifications" className="space-y-4">
              <div>
                <h2 className="text-lg font-bold">live System Alerts & Warnings</h2>
                <p className="text-xs text-slate-400">Class warning indices, automated grade publications, and low attendance notifications logs.</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 space-y-3.5 max-h-[500px] overflow-y-auto scrollbar-thin divide-y divide-slate-100 dark:divide-slate-800">
                {notifications.map((notif, i) => (
                  <div key={notif.id} className={`flex gap-3.5 pt-3.5 ${i === 0 ? 'pt-0 border-none' : ''} text-xs`}>
                    <div className="h-6 w-6 rounded-full bg-red-100 flex items-center justify-center text-red-500 dark:bg-red-950 dark:text-red-400">📢</div>
                    <div>
                      <h4 className="font-bold text-slate-800 dark:text-slate-100">{notif.title}</h4>
                      <p className="mt-1 text-slate-500 dark:text-slate-430 leading-relaxed">{notif.message}</p>
                      <span className="font-mono text-[9px] text-slate-400 mt-1 block">LOG DATE: {new Date(notif.date).toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}


          {/* =======================================
              13. DEVELOPER HUB & BACKEND PORTALS
              ======================================= */}
          {activeTab === 'dev' && (
            <div id="tab-view-developer-portal" className="animate-fadeIn">
              <DeveloperPortal />
            </div>
          )}


        </main>
      </div>
    </div>
  );
}
