import { useState } from "react";
import { Search, Bell, Shield, BookOpen, GraduationCap, Sparkles, CheckCircle2 } from "lucide-react";
import { NotificationLog, UserRole } from "../types";

interface TopbarProps {
  role: UserRole;
  setRole: (role: UserRole) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  notifications: NotificationLog[];
  onMarkNotificationsRead: () => void;
}

export default function Topbar({
  role,
  setRole,
  searchTerm,
  setSearchTerm,
  notifications,
  onMarkNotificationsRead
}: TopbarProps) {
  const [showNotifMenu, setShowNotifMenu] = useState(false);

  const unreadNotifs = notifications.filter(n => !n.isRead);

  const roleRoleName = {
    Admin: 'General Administrator',
    Faculty: 'Assigned Course Faculty',
    Student: 'Enrolled Undergrad Student'
  };

  const getNotifIcon = (type: NotificationLog['type']) => {
    switch (type) {
      case 'alert': return <div className="h-7 w-7 rounded-lg bg-red-100 flex items-center justify-center text-red-600 dark:bg-red-950/40 dark:text-red-400"><Bell size={14} /></div>;
      case 'warning': return <div className="h-7 w-7 rounded-lg bg-amber-100 flex items-center justify-center text-amber-600 dark:bg-amber-950/40 dark:text-amber-400"><Bell size={14} /></div>;
      case 'success': return <div className="h-7 w-7 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400"><CheckCircle2 size={14} /></div>;
      default: return <div className="h-7 w-7 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600 dark:bg-blue-950/40 dark:text-blue-400"><Bell size={14} /></div>;
    }
  };

  return (
    <header
      id="topbar-container"
      className="sticky top-0 z-30 flex h-20 w-full items-center justify-between border-b border-slate-200/50 bg-white/85 px-6 backdrop-blur-md dark:border-slate-800/50 dark:bg-slate-900/85 md:px-10"
    >
      {/* Search Input Box */}
      <div id="topbar-search-wrapper" className="relative w-72 md:w-96">
        <Search className="absolute top-2.5 left-3.5 text-slate-400 dark:text-slate-500" size={17} />
        <input
          id="topbar-global-search"
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Global search (Students, courses, ID...)"
          className="h-10 w-full rounded-xl border border-slate-200/60 bg-slate-50/50 pl-10 pr-4 text-xs font-medium text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:border-blue-500/80 focus:bg-white dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-200 dark:placeholder:text-slate-500 dark:focus:border-blue-500"
        />
        {searchTerm && (
          <button
            onClick={() => setSearchTerm("")}
            className="absolute top-2 right-3 rounded bg-slate-200/50 px-1.5 py-0.5 text-[9px] text-slate-500 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-300"
          >
            Clear
          </button>
        )}
      </div>

      {/* Right elements: Notifications, Profile view info */}
      <div id="topbar-right-controls" className="flex items-center gap-4">
        
        {/* Predictive Engine status indicator */}
        <div className="hidden items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-semibold text-emerald-600 dark:bg-emerald-950/25 dark:text-emerald-400 sm:flex">
          <Sparkles size={11} className="animate-spin" style={{ animationDuration: '3s' }} />
          <span>Gemini AI Connected</span>
        </div>

        {/* Notifications Icon with unread count */}
        <div className="relative">
          <button
            id="topbar-notif-btn"
            onClick={() => {
              setShowNotifMenu(!showNotifMenu);
              if (!showNotifMenu) {
                // mark as read after a delay
              }
            }}
            className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-all hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700/80"
          >
            <Bell size={18} />
            {unreadNotifs.length > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white shadow-md shadow-red-500/20">
                {unreadNotifs.length}
              </span>
            )}
          </button>

          {/* Notifications Dropdown card */}
          {showNotifMenu && (
            <div
              id="topbar-notif-menu"
              className="absolute right-0 mt-3 w-80 rounded-2xl border border-slate-200/60 bg-white p-4 shadow-xl shadow-slate-200/40 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 dark:border-slate-800">
                <h3 className="text-xs font-bold text-slate-800 dark:text-slate-100">Live System Alerts ({unreadNotifs.length})</h3>
                {unreadNotifs.length > 0 && (
                  <button 
                    onClick={() => {
                      onMarkNotificationsRead();
                      setShowNotifMenu(false);
                    }}
                    className="text-[10px] font-bold text-blue-600 hover:underline dark:text-blue-400"
                  >
                    Mark read
                  </button>
                )}
              </div>
              <div className="mt-2.5 max-h-72 overflow-y-auto space-y-3 divide-y divide-slate-100 dark:divide-slate-800 scrollbar-thin">
                {notifications.length === 0 ? (
                  <p className="py-6 text-center text-xs text-slate-400">Zero active warnings in log files.</p>
                ) : (
                  notifications.map((notif, idx) => (
                    <div key={notif.id} className={`flex gap-3 pt-2 text-xs ${idx === 0 ? '' : 'border-t border-slate-100 dark:border-slate-800/30'}`}>
                      {getNotifIcon(notif.type)}
                      <div className="flex-1">
                        <p className={`font-semibold text-slate-700 dark:text-slate-300 ${!notif.isRead ? 'text-black dark:text-white font-bold' : ''}`}>
                          {notif.title}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400 leading-snug">{notif.message}</p>
                        <span className="mt-1 block text-[9px] font-mono text-slate-400">{new Date(notif.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Identity profile details */}
        <div id="topbar-user-avatar" className="flex items-center gap-3 border-l border-slate-100 pl-4 dark:border-slate-800">
          <div className="hidden text-right md:block">
            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">
              {role === 'Admin' ? 'Dr. Arthur Pendragon' : (role === 'Faculty' ? 'Dr. Alan Turing' : 'Marcus Aurelius')}
            </h4>
            <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 block">
              {roleRoleName[role]}
            </span>
          </div>

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {role === 'Admin' ? (
              <Shield size={18} className="text-blue-500" />
            ) : role === 'Faculty' ? (
              <BookOpen size={18} className="text-indigo-500" />
            ) : (
              <GraduationCap size={18} className="text-cyan-500" />
            )}
          </div>
        </div>

      </div>
    </header>
  );
}
