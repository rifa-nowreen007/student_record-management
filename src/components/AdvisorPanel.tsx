import { useState, useEffect } from "react";
import { Sparkles, GraduationCap, ArrowRight, BrainCircuit, MessageSquare, Loader2, HelpCircle } from "lucide-react";
import { Student, Marks, Attendance } from "../types";

interface AdvisorPanelProps {
  students: Student[];
  marks: Marks[];
  attendance: Attendance[];
}

export default function AdvisorPanel({ students, marks, attendance }: AdvisorPanelProps) {
  const [selectedStudentId, setSelectedStudentId] = useState("");
  const [advisorReport, setAdvisorReport] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [loadingStep, setLoadingStep] = useState(0);

  // Loading steps animation
  const steps = [
    "Compiling academic transcript indexes...",
    "Calculating subject-wise grade distributions...",
    "Auditing classroom attendance records...",
    "Querying Google Gemini 3.5 AI diagnostics...",
    "Structuring tactical academic advisory report..."
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (loading) {
      setLoadingStep(0);
      interval = setInterval(() => {
        setLoadingStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
      }, 1500);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const handleGenerateAdvisorInsight = async () => {
    if (!selectedStudentId) {
      setError("Please select a student record to proceed.");
      return;
    }

    setLoading(true);
    setError("");
    setAdvisorReport("");

    try {
      const response = await fetch("/api/gemini/advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentId: selectedStudentId }),
      });
      const data = await response.json();
      if (response.ok && data.response) {
        setAdvisorReport(data.response);
      } else {
        setError(data.error || "Unable to retrieve advisor analysis.");
      }
    } catch (err: any) {
      setError("Server communications failed. Verify local node is running. Detail: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const selectedStudent = students.find(s => s.id === selectedStudentId);

  // Helper parser for markdown syntax
  const renderParsedMarkdown = (text: string) => {
    if (!text) return null;
    const lines = text.split("\n");
    return lines.map((line, idx) => {
      const trimmed = line.trim();
      if (trimmed.startsWith("###")) {
        return (
          <h4 key={idx} className="text-sm font-bold text-slate-800 dark:text-slate-100 mt-5 mb-2.5 flex items-center gap-1.5 border-b border-slate-100 pb-1.5 dark:border-slate-800">
            <span className="h-2 w-2 rounded-full bg-blue-500" />
            {trimmed.replace(/^###\s*/, "")}
          </h4>
        );
      }
      if (trimmed.startsWith("*") || trimmed.startsWith("-")) {
        // Strip marker
        const content = trimmed.replace(/^[\*\-]\s*/, "");
        // Highlight bold text if any
        return (
          <li key={idx} className="text-xs text-slate-600 dark:text-slate-400 ml-4 list-disc mb-1 leading-relaxed">
            {parseBoldText(content)}
          </li>
        );
      }
      if (trimmed.startsWith('"') || trimmed.startsWith("*_") || trimmed.startsWith("_*")) {
        return (
          <div key={idx} className="my-4 p-3.5 rounded-xl border-l-[3px] border-blue-500 bg-blue-50/20 text-xs italic text-slate-600 dark:bg-slate-900/40 dark:text-slate-300">
            {trimmed.replace(/^[\x22\*\_\s]+|[\x22\*\_\s]+$/g, "")}
          </div>
        );
      }
      if (trimmed === "") return <div key={idx} className="h-2" />;
      return (
        <p key={idx} className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-1.5">
          {parseBoldText(trimmed)}
        </p>
      );
    });
  };

  const parseBoldText = (text: string) => {
    const parts = text.split(/\*\*([^*]+)\*\*/g);
    if (parts.length === 1) return text;
    return parts.map((part, i) => i % 2 === 1 ? <strong key={i} className="font-bold text-slate-800 dark:text-slate-200">{part}</strong> : part);
  };

  return (
    <div id="ai-advisor-container" className="rounded-2xl border border-slate-200/50 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/60 backdrop-blur-md">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400">
            <BrainCircuit size={18} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
              AI Academic Advisor Dean
              <span className="rounded bg-gradient-to-r from-blue-600 to-indigo-600 px-1.5 py-0.5 text-[8px] font-mono font-bold uppercase tracking-wider text-white">
                Gemini 3.5
              </span>
            </h3>
            <p className="text-[11px] text-slate-400 dark:text-slate-500">Provide customized predictive diagnostics & diagnostic remedies</p>
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Left selector */}
        <div className="md:col-span-1 space-y-4">
          <div>
            <label className="text-[10px] uppercase tracking-wider font-bold text-slate-400 dark:text-slate-500 block mb-1">
              Select Registrar Student
            </label>
            <select
              id="ai-student-select"
              value={selectedStudentId}
              onChange={(e) => {
                setSelectedStudentId(e.target.value);
                setAdvisorReport("");
                setError("");
              }}
              className="w-full rounded-xl border border-slate-200 p-2.5 text-xs font-medium text-slate-700 outline-none transition-all focus:border-blue-500 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200"
            >
              <option value="">-- Choose Student --</option>
              {students.map((student) => (
                <option key={student.id} value={student.id}>
                  {student.firstName} {student.lastName} ({student.registerNumber})
                </option>
              ))}
            </select>
          </div>

          {selectedStudent && (
            <div className="rounded-xl border border-dashed border-slate-200/80 bg-slate-50/50 p-3.5 dark:border-slate-800 dark:bg-slate-900/30 text-xs">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Metrics audit</span>
              <div className="mt-2 space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-400">Class Year:</span>
                  <span className="font-bold text-slate-700 dark:text-slate-300">Year {selectedStudent.year} (Sem {selectedStudent.semester})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Dept Code:</span>
                  <span className="font-mono font-bold text-blue-600 dark:text-blue-400">CSE</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Courses Graded:</span>
                  <span className="font-bold text-slate-700 dark:text-slate-300">
                    {marks.filter(m => m.studentId === selectedStudentId).length}
                  </span>
                </div>
              </div>
            </div>
          )}

          <button
            id="ai-generate-insights-btn"
            disabled={loading || !selectedStudentId}
            onClick={handleGenerateAdvisorInsight}
            className="w-full h-10 px-4 rounded-xl font-bold text-xs bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white transition-all shadow-md shadow-blue-500/10 flex items-center justify-center gap-1.5 disabled:opacity-50 disabled:scale-100 hover:scale-102 active:scale-98"
          >
            {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles size={14} />}
            Analyze Performance
          </button>
        </div>

        {/* Right Output report display screen */}
        <div className="md:col-span-3 min-h-[250px] rounded-xl border border-slate-200/50 bg-slate-50/50 p-5 dark:border-slate-800 dark:bg-slate-900/30">
          {loading ? (
            <div className="flex flex-col items-center justify-center h-full py-10">
              <Loader2 className="h-8 w-8 text-blue-500 animate-spin mb-4" />
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300 animate-pulse">{steps[loadingStep]}</p>
              <div className="mt-4 w-48 h-1.5 bg-slate-200 rounded-full overflow-hidden dark:bg-slate-800">
                <div 
                  className="h-full bg-blue-500 rounded-full transition-all duration-1000"
                  style={{ width: `${((loadingStep + 1) / steps.length) * 100}%` }}
                />
              </div>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-6 text-red-500">
              <p className="text-xs font-bold">Advisory System Offline Safeguard</p>
              <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1 max-w-sm">{error}</p>
              <button 
                onClick={handleGenerateAdvisorInsight} 
                className="mt-3.5 text-xs text-blue-600 dark:text-blue-400 font-bold hover:underline"
              >
                Retry Request
              </button>
            </div>
          ) : advisorReport ? (
            <div className="prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-300">
              <div className="flex items-center gap-2 mb-3 bg-blue-500/5 p-2 rounded-lg border border-blue-500/20">
                <BrainCircuit size={14} className="text-blue-500" />
                <span className="text-[10px] font-mono uppercase font-bold text-blue-500">Predictive academic advising audit completed</span>
              </div>
              <div className="space-y-1 font-sans">{renderParsedMarkdown(advisorReport)}</div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full py-16 text-center text-slate-400 dark:text-slate-500">
              <HelpCircle size={32} className="text-slate-300 dark:text-slate-700 mb-2.5" />
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Pending Academic Advisor Request</p>
              <p className="text-[11px] mt-1 max-w-xs leading-relaxed">Choose an enrolled student profile and ignite analysis. Real-time grades matrices and lecture frequencies will be dispatched to Google Gemini as mathematical vectors to generate clinical plans.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
