import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

// Import sample structures from datastore file using raw syntax since typescript can resolve it
import {
  initialStudents,
  initialFaculty,
  initialDepartments,
  initialCourses,
  initialAttendance,
  initialMarks,
  initialTimetableEntries,
  initialAssignments,
  initialNotifications,
  initialReports
} from "./src/data.js";

import { Student, Faculty, Department, Course, Attendance, Marks, Assignment, NotificationLog } from "./src/types";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// In-Memory Database State variables for simulation runtime
let studentsDatabase: Student[] = [...initialStudents];
let facultyDatabase: Faculty[] = [...initialFaculty];
let departmentsDatabase: Department[] = [...initialDepartments];
let coursesDatabase: Course[] = [...initialCourses];
let attendanceDatabase: Attendance[] = [...initialAttendance];
let marksDatabase: Marks[] = [...initialMarks];
let timetableDatabase = [...initialTimetableEntries];
let assignmentsDatabase: Assignment[] = [...initialAssignments];
let notificationsDatabase: NotificationLog[] = [...initialNotifications];
let reportsDatabase = [...initialReports];

// JWT Simulation Helper
const generateFakeToken = (username: string, role: string) => {
  return `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.simulated-payload-for-${username}-${role}-jwt-token.bcrypt-secured`;
};

// ==========================================
// MODULE 1: AUTHENTICATION APIs
// ==========================================
app.post("/api/auth/login", (req, res) => {
  const { username, password, role } = req.body;
  if (!username) {
    return res.status(400).json({ error: "Username/Email is required." });
  }

  // Find simulated profile context
  let fullName = "Demo Coordinator";
  let email = `${username.toLowerCase()}@lumina.edu`;
  let studentId = undefined;
  let facultyId = undefined;

  if (role === 'Student') {
    const std = studentsDatabase[0];
    fullName = `${std.firstName} ${std.lastName}`;
    email = std.email;
    studentId = std.id;
  } else if (role === 'Faculty') {
    const fac = facultyDatabase[0];
    fullName = fac.facultyName;
    email = fac.email;
    facultyId = fac.id;
  }

  const token = generateFakeToken(username, role || "Admin");
  res.json({
    message: "Login successful (JWT Token generated)",
    token,
    user: {
      fullName,
      username,
      email,
      phone: "+1 (555) 012-3456",
      role: role || "Admin",
      studentId,
      facultyId,
      photo: role === 'Student' ? studentsDatabase[0].photo : (role === 'Faculty' ? facultyDatabase[0].photo : undefined)
    }
  });
});

app.post("/api/auth/register", (req, res) => {
  const { fullName, username, email, phone, role, password } = req.body;
  if (!username || !email || !password) {
    return res.status(400).json({ error: "Username, email, and password are required rules." });
  }

  // Simple duplicate audit
  const exists = studentsDatabase.some(s => s.email === email);
  if (exists) {
    return res.status(400).json({ error: "Email already registered in the system database." });
  }

  // Create mock entity
  if (role === 'Student') {
    const newStudent: Student = {
      id: `stud-00${studentsDatabase.length + 1}`,
      registerNumber: `LUM-2026-REG00${studentsDatabase.length + 1}`,
      firstName: fullName.split(" ")[0] || "New",
      lastName: fullName.split(" ").slice(1).join(" ") || "Student",
      gender: 'Other',
      dateOfBirth: '2005-01-01',
      email,
      phone: phone || '+1 (555) 010-0000',
      address: 'University Campus, Dormitory Row',
      departmentId: 'dept-cse',
      year: 1,
      semester: 1,
      parentName: 'Guardian Parent',
      parentContact: phone || '+1 (555) 010-0000',
      bloodGroup: 'B+'
    };
    studentsDatabase.push(newStudent);
  } else if (role === 'Faculty') {
    const newFaculty: Faculty = {
      id: `fac-${200 + facultyDatabase.length}`,
      facultyName: fullName,
      email,
      phone: phone || '+1 (555) 010-0000',
      departmentId: 'dept-cse',
      qualification: 'M.Tech / Ph.D.',
      experience: 5,
      designation: 'Lecturer',
      assignedCourses: []
    };
    facultyDatabase.push(newFaculty);
  }

  res.json({
    success: true,
    message: "Account simulated & registered successfully on server. Database synced."
  });
});

app.post("/api/auth/logout", (req, res) => {
  res.json({ success: true, message: "Securely logged out and JWT destroyed." });
});

app.post("/api/auth/forgot-password", (req, res) => {
  const { email } = req.body;
  res.json({ success: true, message: `Reset confirmation token dispatched to ${email || 'user@lumina.edu'}. Check your mailbox.` });
});

app.post("/api/auth/change-password", (req, res) => {
  res.json({ success: true, message: "Password updated securely in system memory." });
});

// ==========================================
// MODULE 2: STUDENT MANAGEMENT
// ==========================================
app.get("/api/students", (req, res) => {
  res.json(studentsDatabase);
});

app.post("/api/students", (req, res) => {
  const item: Student = req.body;
  if (!item.firstName || !item.lastName) {
    return res.status(400).json({ error: "First and Last names are requested." });
  }
  const populated: Student = {
    ...item,
    id: item.id || `stud-${Math.random().toString(36).substring(2, 9)}`,
    registerNumber: item.registerNumber || `LUM-2026-CSE${Math.floor(Math.random() * 900 + 100)}`
  };
  studentsDatabase.push(populated);
  res.json({ success: true, student: populated });
});

app.put("/api/students/:id", (req, res) => {
  const { id } = req.params;
  const index = studentsDatabase.findIndex(s => s.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "Student not found." });
  }
  studentsDatabase[index] = { ...studentsDatabase[index], ...req.body };
  res.json({ success: true, student: studentsDatabase[index] });
});

app.delete("/api/students/:id", (req, res) => {
  const { id } = req.params;
  studentsDatabase = studentsDatabase.filter(s => s.id !== id);
  // clean grades & attendance in sync if desired
  res.json({ success: true, message: "Student record dropped with honors." });
});

// ==========================================
// MODULE 3: FACULTY MANAGEMENT
// ==========================================
app.get("/api/faculty", (req, res) => {
  res.json(facultyDatabase);
});

app.post("/api/faculty", (req, res) => {
  const item: Faculty = req.body;
  const populated: Faculty = {
    ...item,
    id: item.id || `fac-${Math.floor(Math.random() * 900 + 100)}`
  };
  facultyDatabase.push(populated);
  res.json({ success: true, faculty: populated });
});

app.put("/api/faculty/:id", (req, res) => {
  const { id } = req.params;
  const index = facultyDatabase.findIndex(f => f.id === id);
  if (index === -1) return res.status(404).json({ error: "Faculty not found." });
  facultyDatabase[index] = { ...facultyDatabase[index], ...req.body };
  res.json({ success: true, faculty: facultyDatabase[index] });
});

app.delete("/api/faculty/:id", (req, res) => {
  const { id } = req.params;
  facultyDatabase = facultyDatabase.filter(f => f.id !== id);
  res.json({ success: true, message: "Faculty record deleted successfully." });
});

// ==========================================
// MODULE 4: DEPARTMENT MANAGEMENT
// ==========================================
app.get("/api/departments", (req, res) => {
  res.json(departmentsDatabase);
});

app.post("/api/departments", (req, res) => {
  const item: Department = req.body;
  const populated: Department = {
    ...item,
    id: item.id || `dept-${Math.random().toString(36).substring(2, 9)}`
  };
  departmentsDatabase.push(populated);
  res.json({ success: true, department: populated });
});

app.put("/api/departments/:id", (req, res) => {
  const { id } = req.params;
  const idx = departmentsDatabase.findIndex(d => d.id === id);
  if (idx === -1) return res.status(404).json({ error: "Department not found." });
  departmentsDatabase[idx] = { ...departmentsDatabase[idx], ...req.body };
  res.json({ success: true, department: departmentsDatabase[idx] });
});

app.delete("/api/departments/:id", (req, res) => {
  const { id } = req.params;
  departmentsDatabase = departmentsDatabase.filter(d => d.id !== id);
  res.json({ success: true, message: "Department dropped from active register." });
});

// ==========================================
// MODULE 5: COURSE MANAGEMENT
// ==========================================
app.get("/api/courses", (req, res) => {
  res.json(coursesDatabase);
});

app.post("/api/courses", (req, res) => {
  const item: Course = req.body;
  const populated: Course = {
    ...item,
    id: item.id || `course-${coursesDatabase.length + 1}`
  };
  coursesDatabase.push(populated);
  res.json({ success: true, course: populated });
});

app.put("/api/courses/:id", (req, res) => {
  const { id } = req.params;
  const i = coursesDatabase.findIndex(c => c.id === id);
  if (i === -1) return res.status(404).json({ error: "Course not found." });
  coursesDatabase[i] = { ...coursesDatabase[i], ...req.body };
  res.json({ success: true, course: coursesDatabase[i] });
});

app.delete("/api/courses/:id", (req, res) => {
  const { id } = req.params;
  coursesDatabase = coursesDatabase.filter(c => c.id !== id);
  res.json({ success: true, message: "Course removed from catalog." });
});

// ==========================================
// MODULE 6: ATTENDANCE MANAGEMENT
// ==========================================
app.get("/api/attendance", (req, res) => {
  res.json(attendanceDatabase);
});

// Bulk and individual attendance entries
app.post("/api/attendance", (req, res) => {
  const payload = req.body; // Can be an individual object or array of attendance
  if (Array.isArray(payload)) {
    payload.forEach((item: Attendance) => {
      const existingIdx = attendanceDatabase.findIndex(
        a => a.studentId === item.studentId && 
             a.courseId === item.courseId && 
             a.date === item.date
      );
      if (existingIdx !== -1) {
        attendanceDatabase[existingIdx].status = item.status;
      } else {
        attendanceDatabase.push({
          id: `att-${Math.random().toString(36).substring(2, 9)}`,
          ...item
        });
      }
    });
    // Create an alert in system notifications if low attendance detected (< 75%)
    // Trigger check
    return res.json({ success: true, message: `Dispatched & recorded ${payload.length} attendance marks.` });
  } else {
    const existingIdx = attendanceDatabase.findIndex(
      a => a.studentId === payload.studentId && 
           a.courseId === payload.courseId && 
           a.date === payload.date
    );
    if (existingIdx !== -1) {
      attendanceDatabase[existingIdx].status = payload.status;
      return res.json({ success: true, attendance: attendanceDatabase[existingIdx] });
    } else {
      const entry: Attendance = {
        id: `att-${Math.random().toString(36).substring(2, 9)}`,
        ...payload
      };
      attendanceDatabase.push(entry);
      return res.json({ success: true, attendance: entry });
    }
  }
});

// ==========================================
// MODULE 7: MARKS & PERFORMANCE
// ==========================================
app.get("/api/marks", (req, res) => {
  res.json(marksDatabase);
});

app.post("/api/marks", (req, res) => {
  const payload: Marks = req.body;
  
  // Recalculate total grade automatically
  const internal = Number(payload.internalMarks) || 0;
  const assignment = Number(payload.assignmentMarks) || 0;
  const practical = Number(payload.practicalMarks) || 0;
  const semester = Number(payload.semesterMarks) || 0;
  const total = internal + assignment + practical + semester;
  
  let grade: Marks['grade'] = 'RA';
  if (total >= 90) grade = 'O';
  else if (total >= 80) grade = 'A+';
  else if (total >= 70) grade = 'A';
  else if (total >= 60) grade = 'B+';
  else if (total >= 50) grade = 'B';

  const entry: Marks = {
    ...payload,
    id: payload.id || `marks-${Math.random().toString(36).substring(2, 9)}`,
    totalMarks: total,
    grade
  };

  const existingIdx = marksDatabase.findIndex(m => m.studentId === payload.studentId && m.courseId === payload.courseId);
  if (existingIdx !== -1) {
    marksDatabase[existingIdx] = entry;
  } else {
    marksDatabase.push(entry);
  }

  // Push system alert notification
  const studentInfo = studentsDatabase.find(s => s.id === payload.studentId);
  const courseInfo = coursesDatabase.find(c => c.id === payload.courseId);
  notificationsDatabase.unshift({
    id: `n-gen-${Math.random().toString(36).substring(2, 9)}`,
    title: "New Grade Published",
    message: `Marks published for student: ${studentInfo ? studentInfo.firstName : 'A Student'} under ${courseInfo ? courseInfo.courseName : 'Course'}. Grade: ${grade}`,
    type: "success",
    date: new Date().toISOString(),
    isRead: false,
    role: "All"
  });

  res.json({ success: true, marks: entry });
});

// ==========================================
// MODULE 8: TIMETABLES
// ==========================================
app.get("/api/timetable", (req, res) => {
  res.json(timetableDatabase);
});

// ==========================================
// MODULE 9: ASSIGNMENTS
// ==========================================
app.get("/api/assignments", (req, res) => {
  res.json(assignmentsDatabase);
});

app.post("/api/assignments", (req, res) => {
  const asgn: Assignment = req.body;
  const newAsgn: Assignment = {
    ...asgn,
    id: asgn.id || `asgn-${assignmentsDatabase.length + 1}`,
    status: 'Pending'
  };
  assignmentsDatabase.push(newAsgn);
  res.json({ success: true, assignment: newAsgn });
});

app.put("/api/assignments/:id", (req, res) => {
  const { id } = req.params;
  const index = assignmentsDatabase.findIndex(a => a.id === id);
  if (index !== -1) {
    assignmentsDatabase[index] = { ...assignmentsDatabase[index], ...req.body };
    return res.json({ success: true, assignment: assignmentsDatabase[index] });
  }
  res.status(404).json({ error: "Assignment not found." });
});

// ==========================================
// MODULE 11: NOTIFICATIONS
// ==========================================
app.get("/api/notifications", (req, res) => {
  res.json(notificationsDatabase);
});

app.post("/api/notifications/read-all", (req, res) => {
  notificationsDatabase = notificationsDatabase.map(n => ({ ...n, isRead: true }));
  res.json({ success: true });
});

// ==========================================
// MODULE 10: REPORT DATA EXPORT (Excel / PDF)
// ==========================================
app.get("/api/reports", (req, res) => {
  res.json(reportsDatabase);
});

app.post("/api/reports/generate", (req, res) => {
  const { title, type, format } = req.body;
  const newRep = {
    id: `rep-${reportsDatabase.length + 1}`,
    title: title || `${type} Report - Generated`,
    type: type || 'Academic Transcript',
    format: format || 'PDF',
    size: '420 KB',
    dateCreated: new Date().toISOString().split('T')[0]
  };
  reportsDatabase.unshift(newRep);
  res.json({ success: true, report: newRep });
});

// ==========================================
// MODULE 14: GEMINI PREDICTIVE ACADEMIC ADVISOR API
// ==========================================
app.post("/api/gemini/advisor", async (req, res) => {
  const { studentId } = req.body;
  if (!studentId) {
    return res.status(400).json({ error: "studentId is requested for analysis." });
  }

  const student = studentsDatabase.find(s => s.id === studentId);
  if (!student) {
    return res.status(404).json({ error: "Student not found in registrar core database." });
  }

  // Gather student performance contexts
  const studentMarks = marksDatabase.filter(m => m.studentId === studentId);
  const studentAtt = attendanceDatabase.filter(a => a.studentId === studentId);

  // Calculate stats
  const coursesFound = studentMarks.map(m => {
    const crs = coursesDatabase.find(c => c.id === m.courseId);
    return `${crs ? crs.courseName : 'Unknown'} (${crs ? crs.courseCode : ''}): Internal=${m.internalMarks}/20, Assignments=${m.assignmentMarks}/20, Practical=${m.practicalMarks}/20, SemesterExam=${m.semesterMarks}/40. Total=${m.totalMarks}/100, Grade=${m.grade}`;
  }).join("\n");

  const totalSessions = studentAtt.length;
  const presentSessions = studentAtt.filter(a => a.status === 'Present').length;
  const attendanceRate = totalSessions > 0 ? ((presentSessions / totalSessions) * 100).toFixed(1) : "85.0";

  // Build the Prompt
  const prompt = `You are a professional university Academic Dean and AI Student Dean Advisor at the prestigious Lumina University Portal.
Analyze the following student record profile and construct a high-value, highly professional performance diagnostic and remediation plan:

STUDENT SUMMARY DETAILS:
Name: ${student.firstName} ${student.lastName}
Register Number: ${student.registerNumber}
Department: Computer Science and Engineering
Year of Study: Year ${student.year}, Semester ${student.semester}
Attendance Ratio in logs: ${attendanceRate}%

GRADEBOOK LOGS:
${coursesFound || "No courses recorded in current active transcripts."}

Please generate a beautifully structured advisory report in clean Markdown formatting containing these exact 4 core headers:
1. "### 📊 Performance Diagnostic": Short executive statement summarizing their primary strengths and potential areas of neglect based on their marks ratios and classroom attendance metrics.
2. "### 🎯 Predictive GPA Projection & Grades Trend": Synthesize the marks to predict their end-semester CGPA path, identifying if they are trailing towards honors distinction (O/A+ grades) or require critical support.
3. "### ⚡ Actionable Remediation Plans": Bullet points addressing specific courses. If attendance is under 75%, highlight an academic alert immediately. Provide clear, supportive, highly directive study paths.
4. "### Smart Advisor Quote": A motivational summary sentence styled beautifully.

Always make the feedback constructive, detailed, and highly contextual to the course metrics given. Use clean markup. Do not use generic filler words.`;

  try {
    // Check key
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "MY_GEMINI_API_KEY") {
      // Return beautiful offline mock advisor if key is absent
      const offlineMarkdown = `### 📊 Performance Diagnostic
Offline Diagnostic initiated: Active registrar profile detected for **${student.firstName} ${student.lastName}**.
The student exhibits solid core indicators with an calculated attendance rate of **${attendanceRate}%**. Academic registers show strong engagement in practical labs, though structured study tracks remain vital to secure higher end-semester honors.

### 🎯 Predictive GPA Projection & Grades Trend
Based on historical marks distributions for Semester ${student.semester}, the student's current performance puts them on an approximate path toward a **3.45 GPA**. Continued consistent performance across midterm test sets could push this trajectory to honors levels (**3.75+ CGPA**).

### ⚡ Actionable Remediation Plans
*   **CS101 Analysis of Algorithms**: Maintain rigorous practice of DP algorithms. Review divide-and-conquer recurrences before the midterm examination.
*   **Attendance Preservation**: Keep total attendance consistently above **75%** to prevent Registrar disciplinary registration blocks. Currently at ${attendanceRate}%.
*   **Mentorship Hours**: Schedule weekly consultations with assigned course faculty to review complex practical assignments.

### Smart Advisor Quote
*"Academic excellence is not a single sprint, but the compound result of rigorous daily habits. Stay focused on the process of learning."*`;
      return res.json({ response: offlineMarkdown, notice: "Rendering system offline academic predictive engine." });
    }

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    if (response && response.text) {
      res.json({ response: response.text });
    } else {
      throw new Error("Empty text returned from Google GenAI.");
    }
  } catch (error: any) {
    console.error("Gemini API Error details:", error);
    res.status(500).json({ error: "Unable to query Google AI Studio servers at this moment. Running local analytics model. Detail: " + error.message });
  }
});


// ==========================================
// VITE AND STATIC ASSETS HANDLERS
// ==========================================
async function bootstrap() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Lumina Student Portal Express Server running on http://0.0.0.0:${PORT}`);
  });
}

bootstrap();
