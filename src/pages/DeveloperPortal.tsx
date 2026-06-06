import { useState } from "react";
import { Database, Terminal, FileCode, CheckCircle2, Copy, Play, ArrowRight, Settings, Info, Server, Layers } from "lucide-react";
import ERDiagram from "../components/ERDiagram";

export default function DeveloperPortal() {
  const [activeSubTab, setActiveSubTab] = useState<'api' | 'springboot' | 'mysql' | 'er'>('er');
  const [apiConsoleOutput, setApiConsoleOutput] = useState<any>(null);
  const [loadingApi, setLoadingApi] = useState(false);
  const [copiedText, setCopiedText] = useState("");

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(""), 2000);
  };

  const testApi = async (endpoint: string, method: string = "GET", body?: any) => {
    setLoadingApi(true);
    setApiConsoleOutput("Querying internal node container Express services...");
    try {
      const response = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: body ? JSON.stringify(body) : undefined,
      });
      const data = await response.json();
      setApiConsoleOutput(data);
    } catch (err: any) {
      setApiConsoleOutput({ error: "API connection offline. Detail: " + err.message });
    } finally {
      setLoadingApi(false);
    }
  };

  const springBootController = `package com.lumina.student.controller;

import com.lumina.student.entity.Student;
import com.lumina.student.service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "*", maxAge = 3600)
public class StudentController {

    @Autowired
    private StudentService studentService;

    @GetMapping
    @PreAuthorize("hasRole('ADMIN') or hasRole('FACULTY')")
    public List<Student> getAllStudents() {
        return studentService.findAll();
    }

    @GetMapping("/paged")
    @PreAuthorize("hasRole('ADMIN') or hasRole('FACULTY')")
    public Page<Student> getStudentsPaged(Pageable pageable) {
        return studentService.findPage(pageable);
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> registerStudent(@Valid @RequestBody Student student) {
        if (studentService.existsByEmail(student.getEmail())) {
            return ResponseEntity.badRequest().body("Error: Email already in registry.");
        }
        Student saved = studentService.save(student);
        return ResponseEntity.ok(saved);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('FACULTY')")
    public ResponseEntity<?> updateStudent(@PathVariable String id, @Valid @RequestBody Student details) {
        Student updated = studentService.update(id, details);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> terminateRegistration(@PathVariable String id) {
        studentService.deleteById(id);
        return ResponseEntity.ok("Student register terminated with immediate status.");
    }
}`;

  const springBootEntity = `package com.lumina.student.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;

@Entity
@Table(name = "students", uniqueConstraints = {
  @UniqueConstraint(columnNames = "registerNumber"),
  @UniqueConstraint(columnNames = "email")
})
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Student {

    @Id
    private String id;

    @NotBlank
    @Size(max = 50)
    private String registerNumber;

    @NotBlank
    @Size(max = 100)
    private String firstName;

    @NotBlank
    @Size(max = 100)
    private String lastName;

    @NotBlank
    @Email
    private String email;

    @Size(max = 20)
    private String phone;

    private String address;

    @NotBlank
    private String departmentId;

    @Min(1) @Max(4)
    private int year;

    @Min(1) @Max(8)
    private int semester;

    @Size(max = 150)
    private String parentName;

    @Size(max = 20)
    private String parentContact;

    @Size(max = 5)
    private String bloodGroup;

    private String photo;
}`;

  const springBootJwt = `package com.lumina.student.security;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Component;
import java.security.Key;
import java.util.Date;

@Component
public class JwtTokenProvider {

    @Value("\${lumina.app.jwtSecret:LuminaUniversitySecureJWTSecretTokenLongString}")
    private String jwtSecret;

    @Value("\${lumina.app.jwtExpirationMs:86400000}")
    private int jwtExpirationMs;

    private Key getSigningKey() {
        return Keys.hmacShaKeyFor(jwtSecret.getBytes());
    }

    public String generateJwtToken(Authentication authentication) {
        UserDetailsImpl userPrincipal = (UserDetailsImpl) authentication.getPrincipal();

        return Jwts.builder()
                .setSubject(userPrincipal.getUsername())
                .claim("role", userPrincipal.getAuthorities())
                .setIssuedAt(new Date())
                .setExpiration(new Date((new Date()).getTime() + jwtExpirationMs))
                .signWith(getSigningKey(), SignatureAlgorithm.HS256)
                .compact();
    }

    public String getUserNameFromJwtToken(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(getSigningKey())
                .build()
                .parseClaimsJws(token)
                .getBody()
                .getSubject();
    }

    public boolean validateJwtToken(String authToken) {
        try {
            Jwts.parserBuilder().setSigningKey(getSigningKey()).build().parseClaimsJws(authToken);
            return true;
        } catch (JwtException | IllegalArgumentException e) {
            System.err.println("Invalid cryptographic signature: " + e.getMessage());
        }
        return false;
    }
}`;

  const mysqlDDL = `-- =======================================================
-- LUMINA UNIVERSITY PORTAL - PRODUCTION SCHEMAS (MySQL)
-- =======================================================

CREATE DATABASE IF NOT EXISTS lumina_campus_db;
USE lumina_campus_db;

-- 1. Departments Table
CREATE TABLE departments (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    code VARCHAR(10) UNIQUE NOT NULL,
    hod_name VARCHAR(150),
    description TEXT
);

-- 2. Users & Core Authentication
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(255) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(60) NOT NULL, -- BCrypt Hash
    role VARCHAR(50) NOT NULL REFERENCES roles(name)
);

-- 3. Students Registry
CREATE TABLE students (
    id VARCHAR(50) PRIMARY KEY,
    register_number VARCHAR(100) UNIQUE NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    gender VARCHAR(20),
    date_of_birth DATE,
    email VARCHAR(150) UNIQUE NOT NULL,
    phone VARCHAR(20),
    address TEXT,
    department_id VARCHAR(50),
    year INT NOT NULL,
    semester INT NOT NULL,
    parent_name VARCHAR(150),
    parent_contact VARCHAR(20),
    blood_group VARCHAR(10),
    photo TEXT,
    FOREIGN KEY (department_id) REFERENCES departments(id) ON UPDATE CASCADE
);

-- 4. Faculty Table
CREATE TABLE faculty (
    id VARCHAR(50) PRIMARY KEY,
    faculty_name VARCHAR(150) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    phone VARCHAR(20),
    department_id VARCHAR(50),
    qualification VARCHAR(100),
    experience INT DEFAULT 0,
    designation VARCHAR(50),
    photo TEXT,
    FOREIGN KEY (department_id) REFERENCES departments(id)
);

-- 5. Courses Table
CREATE TABLE courses (
    id VARCHAR(50) PRIMARY KEY,
    course_code VARCHAR(20) UNIQUE NOT NULL,
    course_name VARCHAR(150) NOT NULL,
    credits INT NOT NULL DEFAULT 3,
    semester INT NOT NULL,
    department_id VARCHAR(50),
    faculty_id VARCHAR(50),
    description TEXT,
    FOREIGN KEY (department_id) REFERENCES departments(id),
    FOREIGN KEY (faculty_id) REFERENCES faculty(id) ON DELETE SET NULL
);

-- 6. Joint Student Courses
CREATE TABLE student_courses (
    student_id VARCHAR(50),
    course_id VARCHAR(50),
    PRIMARY KEY (student_id, course_id),
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
);

-- 7. Daily Attendance table
CREATE TABLE attendance (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id VARCHAR(50) NOT NULL,
    course_id VARCHAR(50) NOT NULL,
    date DATE NOT NULL,
    status VARCHAR(20) NOT NULL, -- Present | Absent
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
    CONSTRAINT unique_attendance UNIQUE (student_id, course_id, date)
);

-- 8. Marks Gradebook
CREATE TABLE marks (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id VARCHAR(50) NOT NULL,
    course_id VARCHAR(50) NOT NULL,
    internal_marks INT DEFAULT 0 CHECK (internal_marks <= 20),
    assignment_marks INT DEFAULT 0 CHECK (assignment_marks <= 20),
    practical_marks INT DEFAULT 0 CHECK (practical_marks <= 20),
    semester_marks INT DEFAULT 0 CHECK (semester_marks <= 40),
    total_marks INT GENERATED ALWAYS AS (internal_marks + assignment_marks + practical_marks + semester_marks) STORED,
    grade VARCHAR(5),
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
);

-- =======================================================
-- INDEXING STRATEGIES FOR OPTIMAL Performance
-- =======================================================
CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_students_dept ON students(department_id);
CREATE INDEX idx_attendance_day ON attendance(status, date);
CREATE INDEX idx_marks_std_crs ON marks(student_id, course_id);
`;

  return (
    <div className="space-y-6">
      
      {/* Dev header summary */}
      <div className="rounded-2xl bg-gradient-to-tr from-slate-900 to-indigo-950 p-6 text-white shadow-xl">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-300 border border-indigo-500/25">
            <Terminal size={22} className="text-blue-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">University Developer Centre</h2>
            <p className="text-xs text-indigo-200 mt-1">Explore interactive sandbox diagnostics, production SQL scripts, and Spring Boot JPA architecture models.</p>
          </div>
        </div>
      </div>

      {/* Sub Tabs switcher */}
      <div className="flex flex-wrap gap-2.5 border-b border-slate-200 pb-3 dark:border-slate-800">
        <button
          onClick={() => setActiveSubTab('er')}
          className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all ${
            activeSubTab === 'er'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          <Layers size={13} />
          Entity-Relationship (ER) Model
        </button>
        <button
          onClick={() => setActiveSubTab('springboot')}
          className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all ${
            activeSubTab === 'springboot'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          <FileCode size={13} />
          Spring Boot Architecture
        </button>
        <button
          onClick={() => setActiveSubTab('mysql')}
          className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all ${
            activeSubTab === 'mysql'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          <Database size={13} />
          MySQL Database
        </button>
        <button
          onClick={() => setActiveSubTab('api')}
          className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all ${
            activeSubTab === 'api'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          <Server size={13} />
          Interactive REST Console
        </button>
      </div>

      {/* RENDER ACTIVE DIAGNOSTIC OR EXPORTERS */}

      {activeSubTab === 'er' && (
        <div className="space-y-4">
          <ERDiagram />
        </div>
      )}

      {activeSubTab === 'springboot' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-4">
            <div className="rounded-2xl border border-slate-200 p-4 bg-white dark:border-slate-800 dark:bg-slate-900">
              <h3 className="text-xs font-bold text-slate-800 dark:text-slate-300 mb-2">Architectural Blueprint</h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                The Lumina portal is backed by a 3-tier decoupling framework mirroring corporate standard specs. Components:
              </p>

              <div className="mt-3 space-y-2.5 text-xs text-slate-700 dark:text-slate-400">
                <div className="p-3 bg-slate-50 rounded-lg dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
                  <span className="font-bold text-slate-800 block dark:text-slate-300">1. Controller Layer</span>
                  Exposes standard robust REST entry-points secured using Spring Boot Security and JWT decrypters. Supports custom clearances.
                </div>
                <div className="p-3 bg-slate-50 rounded-lg dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
                  <span className="font-bold text-slate-800 block dark:text-slate-300">2. Service & Repository</span>
                  Executes transactional operations utilizing Spring Data JPA. Integrates pageable matrices and error triggers.
                </div>
                <div className="p-3 bg-slate-50 rounded-lg dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
                  <span className="font-bold text-slate-800 block dark:text-slate-300">3. JPA Entity Scheme</span>
                  Maps columns directly to our physical MySQL indices ensuring safe automated cascading rules on database delete queries.
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            {/* Controller File */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4 dark:border-slate-800">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200 block">
                  📂 StudentController.java (Controller Layer)
                </span>
                <button
                  onClick={() => handleCopy(springBootController, "controller")}
                  className="flex items-center gap-1.5 text-[10px] font-bold text-blue-600 hover:underline dark:text-blue-400"
                >
                  <Copy size={11} /> {copiedText === "controller" ? "Copied!" : "Copy Code"}
                </button>
              </div>
              <pre className="p-4 bg-slate-955 text-emerald-400 border border-slate-800 rounded-xl font-mono text-[10.5px] max-h-60 overflow-y-auto overflow-x-hidden scrollbar-thin leading-relaxed">
{springBootController}
              </pre>
            </div>

            {/* Entity File */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4 dark:border-slate-800">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200 block">
                  📂 Student.java (JPA Entity Mapping Schema)
                </span>
                <button
                  onClick={() => handleCopy(springBootEntity, "entity")}
                  className="flex items-center gap-1.5 text-[10px] font-bold text-blue-600 hover:underline dark:text-blue-400"
                >
                  <Copy size={11} /> {copiedText === "entity" ? "Copied!" : "Copy Code"}
                </button>
              </div>
              <pre className="p-4 bg-slate-955 text-emerald-400 border border-slate-800 rounded-xl font-mono text-[10.5px] max-h-60 overflow-y-auto overflow-x-hidden scrollbar-thin leading-relaxed">
{springBootEntity}
              </pre>
            </div>

            {/* JWT Component */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4 dark:border-slate-800">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200 block">
                  📂 JwtTokenProvider.java (Security Layer)
                </span>
                <button
                  onClick={() => handleCopy(springBootJwt, "jwt")}
                  className="flex items-center gap-1.5 text-[10px] font-bold text-blue-600 hover:underline dark:text-blue-400"
                >
                  <Copy size={11} /> {copiedText === "jwt" ? "Copied!" : "Copy Code"}
                </button>
              </div>
              <pre className="p-4 bg-slate-955 text-emerald-400 border border-slate-800 rounded-xl font-mono text-[10.5px] max-h-60 overflow-y-auto overflow-x-hidden scrollbar-thin leading-relaxed">
{springBootJwt}
              </pre>
            </div>
          </div>
        </div>
      )}

      {activeSubTab === 'mysql' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4 dark:border-slate-800">
              <div>
                <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200">MySQL Database creation script (schema.sql)</h3>
                <p className="text-[10px] text-slate-400 mt-0.5">Defines tables, autoincrements, generated computed columns, references, and indices.</p>
              </div>
              <button
                onClick={() => handleCopy(mysqlDDL, "mysql")}
                className="flex items-center gap-1.5 text-[10px] font-bold text-blue-600 hover:underline dark:text-blue-400"
              >
                <Copy size={11} /> {copiedText === "mysql" ? "Copied!" : "Copy Script"}
              </button>
            </div>
            <pre className="p-4 bg-slate-950 text-emerald-400 border border-slate-800 rounded-xl font-mono text-[10.5px] max-h-96 overflow-y-auto scrollbar-thin leading-normal">
{mysqlDDL}
            </pre>
          </div>
        </div>
      )}

      {activeSubTab === 'api' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Quick API buttons */}
          <div className="md:col-span-1 space-y-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-3 flex items-center gap-1.5">
                <Info size={13} className="text-blue-500" /> Endpoint Index (JWT simulation)
              </h4>

              <div className="space-y-2">
                <div className="flex flex-col gap-1.5">
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Students Registries</span>
                  <button
                    onClick={() => testApi("/api/students")}
                    className="flex items-center justify-between w-full p-2.5 rounded-lg border text-[11px] font-medium bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 select-all dark:bg-slate-800 dark:border-slate-800 dark:text-slate-300"
                  >
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">GET</span>
                    <span className="font-mono">/api/students</span>
                    <Play size={11} className="text-slate-400" />
                  </button>
                </div>

                <div className="flex flex-col gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800/40">
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Lecturers Directories</span>
                  <button
                    onClick={() => testApi("/api/faculty")}
                    className="flex items-center justify-between w-full p-2.5 rounded-lg border text-[11px] font-medium bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 dark:bg-slate-800 dark:border-slate-800 dark:text-slate-300"
                  >
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">GET</span>
                    <span className="font-mono">/api/faculty</span>
                    <Play size={11} className="text-slate-400" />
                  </button>
                </div>

                <div className="flex flex-col gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800/40">
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Courses Catalog</span>
                  <button
                    onClick={() => testApi("/api/courses")}
                    className="flex items-center justify-between w-full p-2.5 rounded-lg border text-[11px] font-medium bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 dark:bg-slate-800 dark:border-slate-800 dark:text-slate-300"
                  >
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">GET</span>
                    <span className="font-mono">/api/courses</span>
                    <Play size={11} className="text-slate-400" />
                  </button>
                </div>

                <div className="flex flex-col gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800/40">
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Attendance Logs</span>
                  <button
                    onClick={() => testApi("/api/attendance")}
                    className="flex items-center justify-between w-full p-2.5 rounded-lg border text-[11px] font-medium bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 dark:bg-slate-800 dark:border-slate-800 dark:text-slate-300"
                  >
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">GET</span>
                    <span className="font-mono">/api/attendance</span>
                    <Play size={11} className="text-slate-400" />
                  </button>
                </div>

              </div>
            </div>
          </div>

          {/* Console terminal response */}
          <div className="md:col-span-2 rounded-2xl border border-slate-200 bg-slate-900 p-5 dark:border-slate-800 flex flex-col h-[400px]">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5 mb-3.5">
              <span className="text-[11px] font-mono font-semibold text-slate-400 flex items-center gap-1.5">
                <Terminal size={12} className="text-blue-400" /> Sandbox API Response Payload Console
              </span>
              {apiConsoleOutput && (
                <button
                  onClick={() => setApiConsoleOutput(null)}
                  className="text-[9px] font-bold text-slate-500 hover:text-slate-300 uppercase"
                >
                  Clear Console
                </button>
              )}
            </div>

            <div className="flex-1 overflow-auto bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs dark:border-slate-800">
              {loadingApi ? (
                <div className="flex items-center gap-2 text-blue-400">
                  <Loader className="animate-spin" /> {apiConsoleOutput}
                </div>
              ) : apiConsoleOutput ? (
                <pre className="text-emerald-400 max-w-full overflow-x-auto select-text scrollbar-thin whitespace-pre">
                  {JSON.stringify(apiConsoleOutput, null, 2)}
                </pre>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-slate-600 font-normal">
                  <span>CONSOLE IDLE STATUS</span>
                  <span className="text-[10px] text-slate-400/50 mt-1">Select an endpoint on the left to fire a REST simulation transaction against our Node live microservice.</span>
                </div>
              )}
            </div>
          </div>

        </div>
      )}

    </div>
  );
}

// Simple loader helper inside component
function Loader({ className }: { className?: string }) {
  return (
    <svg className={`animate-spin h-3.5 w-3.5 ${className}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
  );
}
