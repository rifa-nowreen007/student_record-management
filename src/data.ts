import { Student, Faculty, Department, Course, Attendance, Marks, TimetableEntry, Assignment, NotificationLog, AcademicReport } from './types';

export const initialDepartments: Department[] = [
  {
    id: 'dept-cse',
    name: 'Computer Science & Engineering',
    code: 'CSE',
    hodName: 'Dr. Arthur Pendragon',
    description: 'Focuses on computing systems, theory, algorithms, AI/ML, and secure platform engineering.'
  },
  {
    id: 'dept-ece',
    name: 'Electronics & Communication Engineering',
    code: 'ECE',
    hodName: 'Dr. Sarah Connor',
    description: 'Covers VLSI designs, signal processing, embedded systems, microprocessors and modern telecom networks.'
  },
  {
    id: 'dept-me',
    name: 'Mechanical Engineering',
    code: 'ME',
    hodName: 'Dr. Tony Stark',
    description: 'Encompasses thermodynamics, robotics, advanced CAD, machinery design, fluid mechanics and aerospace.'
  },
  {
    id: 'dept-ce',
    name: 'Civil Engineering',
    code: 'CE',
    hodName: 'Dr. Bruce Banner',
    description: 'Focuses on structural engineering, geotechnics, environmental engineering and smart urban developments.'
  }
];

export const initialFaculty: Faculty[] = [
  {
    id: 'fac-101',
    facultyName: 'Dr. Alan Turing',
    email: 'alan.turing@lumina.edu',
    phone: '+1 (555) 019-2031',
    departmentId: 'dept-cse',
    qualification: 'Ph.D. in Computer Science (Cambridge)',
    experience: 15,
    designation: 'Professor',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    assignedCourses: ['course-1', 'course-2']
  },
  {
    id: 'fac-102',
    facultyName: 'Dr. Elizabeth Blackwell',
    email: 'elizabeth.b@lumina.edu',
    phone: '+1 (555) 018-9999',
    departmentId: 'dept-cse',
    qualification: 'Ph.D. in Machine Learning (Stanford)',
    experience: 8,
    designation: 'Associate Professor',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    assignedCourses: ['course-3']
  },
  {
    id: 'fac-103',
    facultyName: 'Dr. Richard Feynman',
    email: 'richard.fey@lumina.edu',
    phone: '+1 (555) 017-8822',
    departmentId: 'dept-ece',
    qualification: 'Ph.D. in Quantum Electrodynamics (Princeton)',
    experience: 20,
    designation: 'Professor',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    assignedCourses: ['course-4', 'course-5']
  },
  {
    id: 'fac-104',
    facultyName: 'Prof. Ada Lovelace',
    email: 'ada.lovelace@lumina.edu',
    phone: '+1 (555) 014-4321',
    departmentId: 'dept-cse',
    qualification: 'M.Tech in Software Systems (MIT)',
    experience: 6,
    designation: 'Assistant Professor',
    photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
    assignedCourses: ['course-6']
  },
  {
    id: 'fac-105',
    facultyName: 'Dr. Nikola Tesla',
    email: 'nikola.tesla@lumina.edu',
    phone: '+1 (555) 016-7711',
    departmentId: 'dept-ece',
    qualification: 'Ph.D. in Electrical Engineering (Graz)',
    experience: 12,
    designation: 'Associate Professor',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    assignedCourses: ['course-7']
  }
];

export const initialCourses: Course[] = [
  {
    id: 'course-1',
    courseCode: 'CS101',
    courseName: 'Analysis of Algorithms',
    credits: 4,
    semester: 3,
    departmentId: 'dept-cse',
    facultyId: 'fac-101',
    description: 'Covers advanced algorithm design strategies: divide-conquer, greedy heuristics, DP, and NP-completeness.'
  },
  {
    id: 'course-2',
    courseCode: 'CS102',
    courseName: 'Database Management Systems',
    credits: 3,
    semester: 4,
    departmentId: 'dept-cse',
    facultyId: 'fac-101',
    description: 'Relational algebra, SQL language engines, indexing, transaction processing, normalization, and replication.'
  },
  {
    id: 'course-3',
    courseCode: 'CS201',
    courseName: 'Deep Learning & Neural Networks',
    credits: 4,
    semester: 6,
    departmentId: 'dept-cse',
    facultyId: 'fac-102',
    description: 'Introduction to CNNs, RNNs, transformers, loss optimization, backpropagation, and PyTorch frameworks.'
  },
  {
    id: 'course-4',
    courseCode: 'EC101',
    courseName: 'Microprocessors and Interfacing',
    credits: 3,
    semester: 4,
    departmentId: 'dept-ece',
    facultyId: 'fac-103',
    description: '8086 architecture, assembly coding, peripheral interrupts, Memory segmentations, and hardware ports.'
  },
  {
    id: 'course-5',
    courseCode: 'EC102',
    courseName: 'Wireless Communication Systems',
    credits: 3,
    semester: 6,
    departmentId: 'dept-ece',
    facultyId: 'fac-103',
    description: 'Focuses on 4G/5G protocols, MIMO topologies, fading mitigation, spectrum analysis, and channel models.'
  },
  {
    id: 'course-6',
    courseCode: 'CS302',
    courseName: 'Web Platform Architecture',
    credits: 3,
    semester: 5,
    departmentId: 'dept-cse',
    facultyId: 'fac-104',
    description: 'Building distributed modern web systems utilizing REST, full-stack MVC, caching, CORS, and performance profiling.'
  },
  {
    id: 'course-7',
    courseCode: 'EC203',
    courseName: 'Signals and Systems',
    credits: 4,
    semester: 3,
    departmentId: 'dept-ece',
    facultyId: 'fac-105',
    description: 'Continuous and discrete-time signals, Fourier transforms, Laplace domains, and LTI filter systems.'
  }
];

export const initialStudents: Student[] = [
  {
    id: 'stud-001',
    registerNumber: 'LUM-2023-CSE001',
    firstName: 'Marcus',
    lastName: 'Aurelius',
    gender: 'Male',
    dateOfBirth: '2004-04-26',
    email: 'marcus.aurelius@lumina.edu',
    phone: '+1 (555) 013-1211',
    address: '10 Stoic Row, Rome Hall, Campus East',
    departmentId: 'dept-cse',
    year: 3,
    semester: 5,
    parentName: 'Antoninus Pius',
    parentContact: '+1 (555) 013-9988',
    bloodGroup: 'O+',
    photo: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150'
  },
  {
    id: 'stud-002',
    registerNumber: 'LUM-2023-CSE002',
    firstName: 'Sophia',
    lastName: 'Kovalevskaya',
    gender: 'Female',
    dateOfBirth: '2004-01-15',
    email: 'sophia.k@lumina.edu',
    phone: '+1 (555) 015-8833',
    address: '42 Analysis Lane, Calculus Square',
    departmentId: 'dept-cse',
    year: 3,
    semester: 5,
    parentName: 'Vasily Kovalevsky',
    parentContact: '+1 (555) 015-7766',
    bloodGroup: 'A-',
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150'
  },
  {
    id: 'stud-003',
    registerNumber: 'LUM-2023-ECE001',
    firstName: 'Albert',
    lastName: 'Einstein',
    gender: 'Male',
    dateOfBirth: '2004-03-14',
    email: 'albert.einstein@lumina.edu',
    phone: '+1 (555) 017-1905',
    address: 'E=mc2 Boulevard, Relativity Heights',
    departmentId: 'dept-ece',
    year: 3,
    semester: 5,
    parentName: 'Hermann Einstein',
    parentContact: '+1 (555) 017-1879',
    bloodGroup: 'AB+',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150'
  },
  {
    id: 'stud-004',
    registerNumber: 'LUM-2024-CSE101',
    firstName: 'Emily',
    lastName: 'Noether',
    gender: 'Female',
    dateOfBirth: '2005-03-23',
    email: 'emily.noether@lumina.edu',
    phone: '+1 (555) 012-7771',
    address: '17 Symmetry Drive, Ring Theory Park',
    departmentId: 'dept-cse',
    year: 2,
    semester: 3,
    parentName: 'Max Noether',
    parentContact: '+1 (555) 012-7770',
    bloodGroup: 'B+',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150'
  },
  {
    id: 'stud-005',
    registerNumber: 'LUM-2024-ECE102',
    firstName: 'Michael',
    lastName: 'Faraday',
    gender: 'Male',
    dateOfBirth: '2005-09-22',
    email: 'michael.faraday@lumina.edu',
    phone: '+1 (555) 013-4422',
    address: '1 Induction Circuit, Electromagnetic Village',
    departmentId: 'dept-ece',
    year: 2,
    semester: 3,
    parentName: 'James Faraday',
    parentContact: '+1 (555) 013-4400',
    bloodGroup: 'O-',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150'
  }
];

// Seed Attendance data for the courses
export const initialAttendance: Attendance[] = [
  // Marcus Attendance for CS101 & CS302
  { id: 'att-1', studentId: 'stud-001', courseId: 'course-1', date: '2026-06-01', status: 'Present' },
  { id: 'att-2', studentId: 'stud-001', courseId: 'course-1', date: '2026-06-02', status: 'Present' },
  { id: 'att-3', studentId: 'stud-001', courseId: 'course-1', date: '2026-06-03', status: 'Absent' },
  { id: 'att-4', studentId: 'stud-001', courseId: 'course-1', date: '2026-06-04', status: 'Present' },
  { id: 'att-5', studentId: 'stud-001', courseId: 'course-1', date: '2026-06-05', status: 'Present' },
  { id: 'att-6', studentId: 'stud-001', courseId: 'course-6', date: '2026-06-01', status: 'Present' },
  { id: 'att-7', studentId: 'stud-001', courseId: 'course-6', date: '2026-06-03', status: 'Present' },
  { id: 'att-8', studentId: 'stud-001', courseId: 'course-6', date: '2026-06-05', status: 'Present' },

  // Sophia Attendance (Perfect 100%)
  { id: 'att-9', studentId: 'stud-002', courseId: 'course-1', date: '2026-06-01', status: 'Present' },
  { id: 'att-10', studentId: 'stud-002', courseId: 'course-1', date: '2026-06-02', status: 'Present' },
  { id: 'att-11', studentId: 'stud-002', courseId: 'course-1', date: '2026-06-03', status: 'Present' },
  { id: 'att-12', studentId: 'stud-002', courseId: 'course-1', date: '2026-06-04', status: 'Present' },
  { id: 'att-13', studentId: 'stud-002', courseId: 'course-1', date: '2026-06-05', status: 'Present' },
  
  // Albert Attendance (High Absenteeism: 40%)
  { id: 'att-14', studentId: 'stud-003', courseId: 'course-4', date: '2026-06-01', status: 'Absent' },
  { id: 'att-15', studentId: 'stud-003', courseId: 'course-4', date: '2026-06-02', status: 'Present' },
  { id: 'att-16', studentId: 'stud-003', courseId: 'course-4', date: '2026-06-03', status: 'Absent' },
  { id: 'att-17', studentId: 'stud-003', courseId: 'course-4', date: '2026-06-04', status: 'Present' },
  { id: 'att-18', studentId: 'stud-003', courseId: 'course-4', date: '2026-06-05', status: 'Absent' },
];

export const initialMarks: Marks[] = [
  // Student 1 (Marcus) CS101 Marks
  {
    id: 'marks-1',
    studentId: 'stud-001',
    courseId: 'course-1',
    internalMarks: 18,
    assignmentMarks: 17,
    practicalMarks: 19,
    semesterMarks: 34,
    totalMarks: 88,
    grade: 'A+'
  },
  // Student 1 (Marcus) CS302 Marks
  {
    id: 'marks-2',
    studentId: 'stud-001',
    courseId: 'course-6',
    internalMarks: 15,
    assignmentMarks: 16,
    practicalMarks: 18,
    semesterMarks: 27,
    totalMarks: 76,
    grade: 'A'
  },
  // Student 2 (Sophia) CS101 Marks (O Grade)
  {
    id: 'marks-3',
    studentId: 'stud-002',
    courseId: 'course-1',
    internalMarks: 20,
    assignmentMarks: 20,
    practicalMarks: 20,
    semesterMarks: 38,
    totalMarks: 98,
    grade: 'O'
  },
  // Student 3 (Albert) EC101 Marks (Grade B)
  {
    id: 'marks-4',
    studentId: 'stud-003',
    courseId: 'course-4',
    internalMarks: 12,
    assignmentMarks: 11,
    practicalMarks: 14,
    semesterMarks: 21,
    totalMarks: 58,
    grade: 'B'
  }
];

export const initialTimetableEntries: TimetableEntry[] = [
  { id: 't-1', day: 'Monday', timeSlot: '09:00 AM - 10:00 AM', courseId: 'course-1', facultyId: 'fac-101', room: 'LHC-301', departmentId: 'dept-cse', semester: 5 },
  { id: 't-2', day: 'Monday', timeSlot: '10:00 AM - 11:00 AM', courseId: 'course-6', facultyId: 'fac-104', room: 'Lab-CSE3', departmentId: 'dept-cse', semester: 5 },
  { id: 't-3', day: 'Tuesday', timeSlot: '11:15 AM - 12:15 PM', courseId: 'course-1', facultyId: 'fac-101', room: 'LHC-301', departmentId: 'dept-cse', semester: 5 },
  { id: 't-4', day: 'Wednesday', timeSlot: '09:00 AM - 10:00 AM', courseId: 'course-6', facultyId: 'fac-104', room: 'LHC-104', departmentId: 'dept-cse', semester: 5 },
  { id: 't-5', day: 'Thursday', timeSlot: '02:00 PM - 03:00 PM', courseId: 'course-3', facultyId: 'fac-102', room: 'LHC-502', departmentId: 'dept-cse', semester: 5 },
  { id: 't-6', day: 'Friday', timeSlot: '10:00 AM - 11:00 AM', courseId: 'course-1', facultyId: 'fac-101', room: 'LHC-301', departmentId: 'dept-cse', semester: 5 },
  { id: 't-7', day: 'Friday', timeSlot: '01:00 PM - 02:00 PM', courseId: 'course-3', facultyId: 'fac-102', room: 'LHC-502', departmentId: 'dept-cse', semester: 5 },
];

export const initialAssignments: Assignment[] = [
  {
    id: 'asgn-1',
    title: 'Shortest Paths Algorithm Implementation',
    description: 'Implement Dijkstra and Bellman-Ford algorithms in Java. Provide time-complexity benchmarking graphs.',
    courseId: 'course-1',
    dueDate: '2026-06-15',
    maxMarks: 20,
    status: 'Submitted',
    studentSubmission: {
      submittedDate: '2026-06-04',
      fileName: 'ShortestPaths_Marcus.zip',
      fileSize: '1.2 MB'
    }
  },
  {
    id: 'asgn-2',
    title: 'DB Schema Normalization Workbench',
    description: 'Normalize the given flat-file billing model to 3NF and Boyce-Codd Normal Form. Write SQL creation scripts.',
    courseId: 'course-2',
    dueDate: '2026-06-20',
    maxMarks: 20,
    status: 'Pending'
  },
  {
    id: 'asgn-3',
    title: 'Custom CNN Image Classifier',
    description: 'Build and train a 5-layer Convolutional Neural Network on the CIFAR-10 classification database.',
    courseId: 'course-3',
    dueDate: '2026-06-10',
    maxMarks: 30,
    status: 'Graded',
    studentSubmission: {
      submittedDate: '2026-06-01',
      fileName: 'CIFAR10_Classifier_Sophia.ipynb',
      fileSize: '4.8 MB',
      gradeReceived: 29,
      feedback: 'Excellent hyperparameter tuning. Model convergence is very stable.'
    }
  }
];

export const initialNotifications: NotificationLog[] = [
  {
    id: 'n-1',
    title: 'Grades Published',
    message: 'Dr. Alan Turing published the Semester Marks for CS101: Analysis of Algorithms.',
    type: 'success',
    date: '2026-06-05T14:30:00Z',
    isRead: false,
    role: 'All'
  },
  {
    id: 'n-2',
    title: 'Critical Low Attendance Alert',
    message: 'Attendance warning: Albert Einstein (LUM-2023-ECE001) has only 40.0% attendance in EC101.',
    type: 'alert',
    date: '2026-06-04T09:15:00Z',
    isRead: false,
    role: 'Admin'
  },
  {
    id: 'n-3',
    title: 'Assignment Deadline Nearing',
    message: 'Deep Learning Assignment 1 is due in 4 days. Submit via the submission portal before midnight.',
    type: 'warning',
    date: '2026-06-06T06:00:00Z',
    isRead: false,
    role: 'Student'
  },
  {
    id: 'n-4',
    title: 'System Announcement',
    message: 'Campus network maintenance will occur this Sunday. Portal access may have brief downtimes.',
    type: 'info',
    date: '2026-06-03T11:00:00Z',
    isRead: true,
    role: 'All'
  }
];

export const initialReports: AcademicReport[] = [
  {
    id: 'rep-1',
    title: 'Overall Student Enrollment Summary q2',
    type: 'Department Analysis',
    format: 'Excel',
    size: '142 KB',
    dateCreated: '2026-06-05'
  },
  {
    id: 'rep-2',
    title: 'CSE-Semester-5 Academic Transcript Report',
    type: 'Academic Transcript',
    format: 'PDF',
    size: '1.2 MB',
    dateCreated: '2026-06-04'
  },
  {
    id: 'rep-3',
    title: 'Lumina June Attendance Compliance Report',
    type: 'Attendance Summary',
    format: 'PDF',
    size: '890 KB',
    dateCreated: '2026-06-05'
  }
];
