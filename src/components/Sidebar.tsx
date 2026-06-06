import { 
  BarChart3, 
  Users, 
  UserSquare2, 
  Building2, 
  BookOpen, 
  Calendar, 
  ClipboardCheck, 
  GraduationCap, 
  Inbox, 
  Bell, 
  FileCheck, 
  Database,
  Menu,
  X,
  Sun,
  Moon,
  ShieldCheck,
  Award
} from "lucide-react";
import { UserRole } from "../types";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  role: UserRole;
  setRole: (role: UserRole) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  isDark: boolean;
  setIsDark: (dark: boolean) => void;
}

export default function Sidebar({
  activeTab,
  setActiveTab,
  role,
  setRole,
  isOpen,
  setIsOpen,
  isDark,
  setIsDark
}: SidebarProps) {

  const menuItems = [
    { id: 'dashboard', name: 'Dashboard', icon: BarChart3, roles: ['Admin', 'Faculty', 'Student'] },
    { id: 'students', name: 'Students Registry', icon: Users, roles: ['Admin', 'Faculty'] },
    { id: 'students-profile', name: 'My Profile', icon: GraduationCap, roles: ['Student'] },
    { id: 'faculty', name: 'Faculty Directory', icon: UserSquare2, roles: ['Admin', 'Student'] },
    { id: 'departments', name: 'Departments', icon: Building2, roles: ['Admin', 'Faculty', 'Student'] },
    { id: 'courses', name: 'Course Catalog', icon: BookOpen, roles: ['Admin', 'Faculty', 'Student'] },
    { id: 'attendance', name: 'Attendance Register', icon: ClipboardCheck, roles: ['Admin', 'Faculty', 'Student'] },
    { id: 'marks', name: 'Grades & Marks', icon: Award, roles: ['Admin', 'Faculty', 'Student'] },
    { id: 'schedule', name: 'Weekly Schedule', icon: Calendar, roles: ['Admin', 'Faculty', 'Student'] },
    { id: 'assignments', name: 'Assignments Portal', icon: Inbox, roles: ['Admin', 'Faculty', 'Student'] },
    { id: 'reports', name: 'Report Center', icon: FileCheck, roles: ['Admin', 'Faculty', 'Student'] },
    { id: 'notifications', name: 'Alerts Hub', icon: Bell, roles: ['Admin', 'Faculty', 'Student'] },
    { id: 'dev', name: 'Developer Center', icon: Database, roles: ['Admin', 'Faculty', 'Student'] },
  ];

  const filteredMenuItems = menuItems.filter(item => item.roles.includes(role));

  const roleColors = {
    Admin: 'from-blue-600 to-blue-800 text-white shadow-blue-500/20',
    Faculty: 'from-violet-600 to-indigo-800 text-white shadow-indigo-500/20',
    Student: 'from-cyan-600 to-teal-800 text-white shadow-cyan-500/20'
  };

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        id="sidebar-mobile-toggle"
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg shadow-blue-500/30 transition-all duration-300 hover:scale-105 active:scale-95 md:hidden"
      >
        {isOpen ? <X id="sidebar-close-icon" size={24} /> : <Menu id="sidebar-open-icon" size={24} />}
      </button>

      {/* Backdrop for mobile */}
      {isOpen && (
        <div 
          id="sidebar-backdrop"
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        id="sidebar-container"
        className={`fixed top-0 bottom-0 left-0 z-40 flex w-72 flex-col border-r border-slate-200/50 bg-white/95 backdrop-blur-md transition-all duration-300 dark:border-slate-800/50 dark:bg-slate-900/95 md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header / Brand */}
        <div id="sidebar-header" className="flex h-20 items-center border-b border-slate-200/50 px-6 dark:border-slate-800/50">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/20">
              <ShieldCheck size={22} />
            </div>
            <div>
              <h1 className="font-sans text-lg font-bold tracking-tight text-slate-800 dark:text-slate-100">Lumina University</h1>
              <span className="text-xs font-mono font-medium text-slate-400 dark:text-slate-500">PORTAL v3.2</span>
            </div>
          </div>
        </div>

        {/* Combined Role Selector / Info Card */}
        <div id="sidebar-role-card" className="p-4 mx-4 my-3 rounded-2xl bg-gradient-to-tr from-slate-50 to-slate-100/50 border border-slate-200/40 dark:from-slate-800/50 dark:to-slate-800/20 dark:border-slate-700/30">
          <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 dark:text-slate-500 block mb-1.5">
            Active Security Access
          </span>
          <div className="flex items-center justify-between gap-1">
            <select
              id="sidebar-role-select"
              value={role}
              onChange={(e) => {
                const selected = e.target.value as UserRole;
                setRole(selected);
                // Redirect user automatically to correct profile-adjusted tab if they switch role
                if (selected === 'Student') {
                  setActiveTab('dashboard');
                } else {
                  setActiveTab('dashboard');
                }
              }}
              className="w-full rounded-lg bg-white border border-slate-200/70 p-2 text-xs font-semibold text-slate-700 shadow-sm outline-none transition-all focus:border-blue-500 dark:bg-slate-800 dark:border-slate-700/60 dark:text-slate-200"
            >
              <option value="Admin">🛡️ General Admin</option>
              <option value="Faculty">🎓 Assigned Faculty</option>
              <option value="Student">🧑 Student Register</option>
            </select>
          </div>
          <div className="mt-2.5 flex items-center justify-between text-xs px-1">
            <span className="text-slate-500 font-medium dark:text-slate-400">Class Clearance:</span>
            <span className={`rounded-full px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider ${
              role === 'Admin' ? 'bg-red-500/10 text-red-600 dark:text-red-400' :
              role === 'Faculty' ? 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400' :
              'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400'
            }`}>
              {role}
            </span>
          </div>
        </div>

        {/* Spacer & Navigation List */}
        <div id="sidebar-navigation" className="flex-1 overflow-y-auto px-4 py-2 space-y-1 scrollbar-thin">
          {filteredMenuItems.map((item) => {
            const Icon = item.icon;
            const isSelected = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`sidebar-nav-${item.id}`}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsOpen(false);
                }}
                className={`flex w-full items-center gap-3.5 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200 active:scale-98 ${
                  isSelected
                    ? 'bg-blue-600 font-semibold text-white shadow-md shadow-blue-500/10 dark:bg-blue-600 dark:text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-slate-200'
                }`}
              >
                <Icon size={18} className={isSelected ? 'text-white' : 'text-slate-400 dark:text-slate-500'} />
                <span>{item.name}</span>
                {isSelected && (
                  <div className="ml-auto h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                )}
              </button>
            );
          })}
        </div>

        {/* Footer / Utilities (Theme Toggle, Identity) */}
        <div id="sidebar-footer" className="border-t border-slate-200/50 p-4 dark:border-slate-800/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-mono font-medium text-slate-500 dark:text-slate-400">Environment Online</span>
            </div>
            
            {/* Theme Toggle Button */}
            <button
              id="sidebar-theme-toggle"
              onClick={() => setIsDark(!isDark)}
              title="Toggle Theme Mode"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 transition-all hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              {isDark ? <Sun size={15} /> : <Moon size={15} />}
            </button>
          </div>
          <div className="mt-3 text-center">
            <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500">© 2026 Lumina Platform Group</span>
          </div>
        </div>
      </aside>
    </>
  );
}
