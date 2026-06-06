/**
 * Academic & Student Record Management System - Types
 */

export interface Student {
  id: string;
  registerNumber: string;
  firstName: string;
  lastName: string;
  gender: 'Male' | 'Female' | 'Other';
  dateOfBirth: string;
  email: string;
  phone: string;
  address: string;
  departmentId: string;
  year: number; // 1st, 2nd, 3rd, 4th
  semester: number; // 1 to 8
  parentName: string;
  parentContact: string;
  bloodGroup: string;
  photo?: string;
}

export interface Faculty {
  id: string;
  facultyName: string;
  email: string;
  phone: string;
  departmentId: string;
  qualification: string;
  experience: number; // years
  designation: 'Professor' | 'Associate Professor' | 'Assistant Professor' | 'Lecturer';
  photo?: string;
  assignedCourses?: string[]; // courseIds
}

export interface Department {
  id: string;
  name: string;
  code: string;
  hodName: string;
  description: string;
}

export interface Course {
  id: string;
  courseCode: string;
  courseName: string;
  credits: number;
  semester: number;
  departmentId: string;
  facultyId: string; // assigned faculty ID
  description: string;
}

export interface Attendance {
  id: string;
  studentId: string;
  courseId: string;
  date: string; // YYYY-MM-DD
  status: 'Present' | 'Absent';
}

export interface Marks {
  id: string;
  studentId: string;
  courseId: string;
  internalMarks: number; // Max 20
  assignmentMarks: number; // Max 20
  practicalMarks: number; // Max 20
  semesterMarks: number; // Max 40
  totalMarks: number; // Max 100
  grade: 'O' | 'A+' | 'A' | 'B+' | 'B' | 'RA';
}

export interface TimetableEntry {
  id: string;
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday';
  timeSlot: string; // e.g., "09:00 AM - 10:00 AM"
  courseId: string;
  facultyId: string;
  room: string;
  departmentId: string;
  semester: number;
}

export interface Assignment {
  id: string;
  title: string;
  description: string;
  courseId: string;
  dueDate: string; // YYYY-MM-DD
  maxMarks: number;
  status: 'Pending' | 'Submitted' | 'Graded';
  studentSubmission?: {
    submittedDate: string;
    fileName?: string;
    fileSize?: string;
    gradeReceived?: number;
    feedback?: string;
  };
}

export interface NotificationLog {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'alert' | 'success';
  date: string;
  isRead: boolean;
  role?: 'All' | 'Admin' | 'Faculty' | 'Student';
}

export interface AcademicReport {
  id: string;
  title: string;
  type: 'Academic Transcript' | 'Attendance Summary' | 'Grade report' | 'Department Analysis';
  format: 'PDF' | 'Excel';
  size: string;
  dateCreated: string;
}

export type UserRole = 'Admin' | 'Faculty' | 'Student';

export interface UserSession {
  fullName: string;
  username: string;
  email: string;
  phone: string;
  role: UserRole;
  photo?: string;
  studentId?: string; // If logged in as student
  facultyId?: string; // If logged in as faculty
}
