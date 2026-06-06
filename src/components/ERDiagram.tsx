import { useState } from "react";
import { Key, Link, ShieldAlert, Database, Info } from "lucide-react";

interface DatabaseTable {
  name: string;
  color: string;
  fields: { name: string; type: string; key?: 'PK' | 'FK'; desc?: string }[];
  indexes?: string[];
}

export default function ERDiagram() {
  const [hoveredTable, setHoveredTable] = useState<string | null>(null);
  const [selectedField, setSelectedField] = useState<string | null>(null);

  const tables: DatabaseTable[] = [
    {
      name: "users",
      color: "border-blue-500 bg-blue-500/10",
      fields: [
        { name: "id", type: "BIGINT (PK)", key: "PK", desc: "User identity sequential number" },
        { name: "username", type: "VARCHAR(255)", desc: "Unique login handle (Indexed)" },
        { name: "email", type: "VARCHAR(255)", desc: "Verified institutional address" },
        { name: "password", type: "VARCHAR(60)", desc: "BCrypt cryptographic double hash" },
        { name: "role", type: "VARCHAR(50)", desc: "Admin, Faculty, Student roles enum" }
      ],
      indexes: ["idx_users_username (UNIQUE)", "idx_users_email (UNIQUE)"]
    },
    {
      name: "students",
      color: "border-cyan-500 bg-cyan-500/10",
      fields: [
        { name: "id", type: "VARCHAR(50) (PK)", key: "PK" },
        { name: "register_number", type: "VARCHAR(100)", desc: "Lumina standard register sequential" },
        { name: "first_name", type: "VARCHAR(100)" },
        { name: "last_name", type: "VARCHAR(100)" },
        { name: "department_id", type: "VARCHAR(50) (FK)", key: "FK", desc: "Linked to departments(id)" },
        { name: "year", type: "INT" },
        { name: "email", type: "VARCHAR(150)" }
      ],
      indexes: ["idx_students_reg (UNIQUE)", "fk_students_department"]
    },
    {
      name: "faculty",
      color: "border-indigo-500 bg-indigo-500/10",
      fields: [
        { name: "id", type: "VARCHAR(50) (PK)", key: "PK" },
        { name: "faculty_name", type: "VARCHAR(150)" },
        { name: "email", type: "VARCHAR(150)" },
        { name: "department_id", type: "VARCHAR(50) (FK)", key: "FK", desc: "Linked to departments(id)" },
        { name: "designation", type: "VARCHAR(100)" }
      ],
      indexes: ["idx_faculty_email (UNIQUE)", "fk_faculty_department"]
    },
    {
      name: "departments",
      color: "border-violet-500 bg-violet-500/10",
      fields: [
        { name: "id", type: "VARCHAR(50) (PK)", key: "PK" },
        { name: "name", type: "VARCHAR(150)" },
        { name: "code", type: "VARCHAR(10)", desc: "e.g., CSE, ECE" },
        { name: "hod_name", type: "VARCHAR(150)" }
      ],
      indexes: ["idx_departments_code (UNIQUE)"]
    },
    {
      name: "courses",
      color: "border-emerald-500 bg-emerald-500/10",
      fields: [
        { name: "id", type: "VARCHAR(50) (PK)", key: "PK" },
        { name: "course_code", type: "VARCHAR(20)" },
        { name: "course_name", type: "VARCHAR(150)" },
        { name: "credits", type: "INT" },
        { name: "department_id", type: "VARCHAR(50) (FK)", key: "FK", desc: "Linked to departments" },
        { name: "faculty_id", type: "VARCHAR(50) (FK)", key: "FK", desc: "Linked to faculty" }
      ],
      indexes: ["idx_courses_code (UNIQUE)", "fk_courses_department", "fk_courses_faculty"]
    },
    {
      name: "attendance",
      color: "border-amber-500 bg-amber-500/10",
      fields: [
        { name: "id", type: "BIGINT (PK)", key: "PK" },
        { name: "student_id", type: "VARCHAR(50) (FK)", key: "FK", desc: "References students(id)" },
        { name: "course_id", type: "VARCHAR(50) (FK)", key: "FK", desc: "References courses(id)" },
        { name: "date", type: "DATE" },
        { name: "status", type: "VARCHAR(20)", desc: "Present | Absent" }
      ],
      indexes: ["idx_attendance_lookup (student_id, date)", "fk_attendance_course"]
    },
    {
      name: "marks",
      color: "border-rose-500 bg-rose-500/10",
      fields: [
        { name: "id", type: "BIGINT (PK)", key: "PK" },
        { name: "student_id", type: "VARCHAR(50) (FK)", key: "FK", desc: "References students(id)" },
        { name: "course_id", type: "VARCHAR(50) (FK)", key: "FK", desc: "References courses(id)" },
        { name: "internal_marks", type: "INT", desc: "Continuous feedback marks (Max 20)" },
        { name: "assignment_marks", type: "INT" },
        { name: "practical_marks", type: "INT" },
        { name: "semester_marks", type: "INT" },
        { name: "total_marks", type: "INT" },
        { name: "grade", type: "VARCHAR(5)" }
      ],
      indexes: ["idx_marks_student_course (student_id, course_id)", "fk_marks_course"]
    }
  ];

  return (
    <div id="er-container" className="p-1 rounded-2xl bg-white border border-slate-200/50 dark:bg-slate-900 dark:border-slate-800">
      <div className="p-4 border-b border-slate-200/60 dark:border-slate-800 bg-gradient-to-r from-slate-50 to-white dark:from-slate-900 dark:to-slate-900 rounded-t-2xl flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <Database size={16} className="text-blue-500" />
            Interactive MySQL ER Diagram
          </h3>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Hover on tables to highlight relationships, index definitions and constraints.</p>
        </div>
        <div className="flex gap-2.5 text-[10px] font-semibold">
          <span className="flex items-center gap-1.5"><Key size={12} className="text-yellow-600" /> Primary Key</span>
          <span className="flex items-center gap-1.5"><Link size={12} className="text-blue-500" /> Relation / FK</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
        {/* Render Tables List visualizer */}
        <div className="lg:col-span-2 space-y-4 max-h-[500px] overflow-y-auto pr-2 scrollbar-thin">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tables.map((table) => {
              const isHovered = hoveredTable === table.name;
              return (
                <div
                  key={table.name}
                  id={`er-table-${table.name}`}
                  onMouseEnter={() => setHoveredTable(table.name)}
                  onMouseLeave={() => setHoveredTable(null)}
                  className={`rounded-xl border transition-all duration-300 ${
                    isHovered 
                      ? 'ring-2 ring-blue-500/50 shadow-md scale-[1.01]' 
                      : 'shadow-sm border-slate-200/60 dark:border-slate-800/80'
                  }`}
                >
                  {/* Table Header */}
                  <div className={`p-3 rounded-t-xl border-b font-mono font-bold text-xs flex justify-between items-center ${table.color} ${
                    isHovered ? 'text-blue-600 dark:text-blue-400' : 'text-slate-700 dark:text-slate-300'
                  }`}>
                    <span className="flex items-center gap-1.5">🗂️ {table.name}</span>
                    <span className="text-[10px] bg-slate-200/50 dark:bg-slate-800 px-1.5 py-0.5 rounded text-slate-500 dark:text-slate-400 font-normal">
                      {table.fields.length} Columns
                    </span>
                  </div>

                  {/* Fields list */}
                  <div className="p-3.5 space-y-2.5 bg-white dark:bg-slate-900/60 rounded-b-xl">
                    {table.fields.map((f) => (
                      <div
                        key={f.name}
                        onClick={() => setSelectedField(selectedField === f.name ? null : f.name)}
                        className="flex flex-col cursor-help group"
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-mono text-slate-700 font-semibold group-hover:text-blue-500 dark:text-slate-300 flex items-center gap-1">
                            {f.key === 'PK' && <Key size={11} className="text-yellow-600 animate-pulse" />}
                            {f.key === 'FK' && <Link size={11} className="text-blue-500" />}
                            {f.name}
                          </span>
                          <span className="font-mono text-[10px] text-slate-400 dark:text-slate-500">{f.type}</span>
                        </div>
                        {selectedField === f.name && f.desc && (
                          <div className="mt-1 p-2 rounded bg-slate-50 border border-slate-100 text-[10px] text-slate-500 dark:bg-slate-800 dark:border-slate-800 dark:text-slate-400">
                            <Info size={10} className="inline mr-1" /> {f.desc}
                          </div>
                        )}
                      </div>
                    ))}

                    {/* Indexes summary */}
                    {table.indexes && (
                      <div className="mt-2.5 pt-2 border-t border-slate-100 dark:border-slate-800/40">
                        <span className="text-[9px] uppercase font-bold tracking-wider font-sans text-slate-400 dark:text-slate-500 block">
                          Mapped Indexes:
                        </span>
                        <div className="mt-1 flex flex-wrap gap-1 font-mono text-[9px]">
                          {table.indexes.map((idx) => (
                            <span key={idx} className="bg-slate-50 text-slate-500 border border-slate-100 px-1 py-0.5 rounded dark:bg-slate-800/50 dark:border-slate-800 dark:text-slate-400">
                              {idx}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ER Constraints Info Guide Box */}
        <div id="er-info-guide" className="rounded-xl border border-blue-100 bg-blue-50/20 p-5 dark:border-slate-800 dark:bg-slate-950/20">
          <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <ShieldAlert size={15} className="text-blue-600" />
            Relational Mapping Constraints
          </h4>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
            These structural entities implement relational schema isolation levels, ensuring optimal indexing and join performance. Key architectural connections:
          </p>

          <ul className="mt-4 space-y-3.5 text-xs text-slate-600 dark:text-slate-400">
            <li className="flex items-start gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-500 mt-1.5" />
              <span>
                <strong>students 🔗 departments:</strong> Cascades updates. Foreign index on <code className="font-mono bg-slate-100 px-1 py-0.5 dark:bg-slate-800 rounded">department_id</code> points to <code className="font-mono bg-slate-100 px-1 py-0.5 dark:bg-slate-800 rounded">departments(id)</code>.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mt-1.5" />
              <span>
                <strong>courses 🔗 faculty:</strong> Assigns curriculum experts. Updates fail if referenced <code className="font-mono bg-slate-100 px-1 py-0.5 dark:bg-slate-800 rounded">faculty_id</code> does not exist.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500 mt-1.5" />
              <span>
                <strong>attendance 🔗 students:</strong> Tracked on high-speed composite index <code className="font-mono bg-slate-100 px-1 py-0.5 dark:bg-slate-800 rounded">(student_id, date)</code> to enable rapid daily range audits and compile instant percentages (Module 6).
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-500 mt-1.5" />
              <span>
                <strong>marks 🔗 grades:</strong> Uses composite index on <code className="font-mono bg-slate-100 px-1 py-0.5 dark:bg-slate-800 rounded">(student_id, course_id)</code> protecting against duplicate core record insertions.
              </span>
            </li>
          </ul>

          <div className="mt-5 p-3 rounded-lg border border-slate-200/30 bg-white/50 text-[10px] text-slate-500 leading-snug dark:bg-slate-900/40">
            💡 <strong>Placements Tip:</strong> This schema fully conforms to 3rd Normal Form (3NF), minimizing redundancy while maximizing write speeds during high-density concurrent login sessions.
          </div>
        </div>
      </div>
    </div>
  );
}
