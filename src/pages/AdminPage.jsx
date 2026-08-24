import React, { useState } from 'react';
import {
  ShieldAlert,
  Users,
  GraduationCap,
  Briefcase,
  Layers,
  Code2,
  BookOpenCheck,
  Plus,
  Trash2,
  Edit,
  CheckCircle2,
  XCircle,
  Activity,
} from 'lucide-react';
import { COURSES, INTERNSHIPS, FREE_APIS, CODING_PROBLEMS, GATE_PYQS } from '../data/mockData';
import { useNotifications } from '../context/NotificationContext';

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('courses'); // 'courses' | 'internships' | 'apis' | 'coding' | 'gate' | 'users'
  const [coursesList, setCoursesList] = useState(COURSES);
  const [internshipsList, setInternshipsList] = useState(INTERNSHIPS);
  const [apisList, setApisList] = useState(FREE_APIS);

  const { addToast } = useNotifications();

  const handleDeleteCourse = (id) => {
    setCoursesList((prev) => prev.filter((c) => c.id !== id));
    addToast('Deleted Course', `Course ${id} deleted cleanly.`, 'info');
  };

  const handleDeleteInternship = (id) => {
    setInternshipsList((prev) => prev.filter((i) => i.id !== id));
    addToast('Deleted Internship', `Listing ${id} removed.`, 'info');
  };

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Platform Admin Control Portal</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">Manage system resources, verify internship postings, and inspect user activity metrics.</p>
        </div>

        <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-bold flex items-center gap-1.5">
          <ShieldAlert className="w-4 h-4" /> Root Administrator
        </span>
      </div>

      {/* Analytics Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-1">
          <p className="text-xs text-slate-400 font-semibold">Total Users</p>
          <p className="text-2xl font-extrabold text-white">15,420</p>
        </div>
        <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-1">
          <p className="text-xs text-slate-400 font-semibold">Active Today</p>
          <p className="text-2xl font-extrabold text-emerald-400">3,890</p>
        </div>
        <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-1">
          <p className="text-xs text-slate-400 font-semibold">Course Enrollments</p>
          <p className="text-2xl font-extrabold text-accent-400">42,100</p>
        </div>
        <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-1">
          <p className="text-xs text-slate-400 font-semibold">Submissions</p>
          <p className="text-2xl font-extrabold text-purple-400">128,900</p>
        </div>
        <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-1">
          <p className="text-xs text-slate-400 font-semibold">Applications</p>
          <p className="text-2xl font-extrabold text-amber-400">9,450</p>
        </div>
        <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-1">
          <p className="text-xs text-slate-400 font-semibold">AI API Calls</p>
          <p className="text-2xl font-extrabold text-cyan-400">312,400</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <div className="flex items-center gap-2 overflow-x-auto text-xs font-semibold scrollbar-none">
          {['courses', 'internships', 'apis', 'coding', 'gate', 'users'].map((t) => (
            <button
              key={t}
              onClick={() => setActiveTab(t)}
              className={`px-4 py-2 rounded-xl capitalize transition-colors ${
                activeTab === t ? 'bg-accent-500 text-white shadow-md' : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <button
          onClick={() => addToast('Add Item', 'Open entity creation form modal.', 'info')}
          className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" /> Add New
        </button>
      </div>

      {/* Management Tables */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-3xl overflow-x-auto shadow-xl">
        {activeTab === 'courses' && (
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-950/80 border-b border-slate-800 text-slate-400 font-semibold uppercase tracking-wider">
                <th className="p-4">Course Title</th>
                <th className="p-4">Instructor</th>
                <th className="p-4">Category</th>
                <th className="p-4">Students</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {coursesList.map((c) => (
                <tr key={c.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="p-4 font-bold text-white">{c.title}</td>
                  <td className="p-4 text-slate-300">{c.instructor}</td>
                  <td className="p-4 text-accent-400">{c.category}</td>
                  <td className="p-4 text-slate-300">{c.students.toLocaleString()}</td>
                  <td className="p-4 text-right space-x-2">
                    <button onClick={() => handleDeleteCourse(c.id)} className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500 hover:text-white">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {activeTab === 'internships' && (
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-950/80 border-b border-slate-800 text-slate-400 font-semibold uppercase tracking-wider">
                <th className="p-4">Role & Company</th>
                <th className="p-4">Location</th>
                <th className="p-4">Stipend</th>
                <th className="p-4">Deadline</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {internshipsList.map((i) => (
                <tr key={i.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="p-4 font-bold text-white">{i.role} ({i.company})</td>
                  <td className="p-4 text-slate-300">{i.location}</td>
                  <td className="p-4 text-emerald-400 font-semibold">{i.stipend}</td>
                  <td className="p-4 text-slate-400">{i.deadline}</td>
                  <td className="p-4 text-right space-x-2">
                    <button onClick={() => handleDeleteInternship(i.id)} className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500 hover:text-white">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
