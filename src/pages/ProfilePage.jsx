import React, { useState } from 'react';
import {
  User,
  GraduationCap,
  Briefcase,
  FolderGit2,
  Award,
  Github,
  Linkedin,
  Globe,
  Plus,
  Trash2,
  Save,
  Upload,
  Camera,
  Check,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const { addToast } = useNotifications();

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    role: user?.role || '',
    college: user?.college || '',
    branch: user?.branch || '',
    graduationYear: user?.graduationYear || '',
    avatar: user?.avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(user?.name || 'Dev')}`,
    bio: user?.bio || '',
    skills: user?.skills || [],
    socials: user?.socials || { github: '', linkedin: '', portfolio: '' },
  });

  const [newSkill, setNewSkill] = useState('');

  const presetAvatars = [
    `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(formData.name || 'Dev')}`,
    `https://api.dicebear.com/7.x/avataaars/svg?seed=Prashant`,
    `https://api.dicebear.com/7.x/bottts/svg?seed=CyberDev`,
    `https://api.dicebear.com/7.x/micah/svg?seed=Coder`,
  ];

  const handleAvatarUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const customImgUrl = event.target.result;
      setFormData((prev) => ({ ...prev, avatar: customImgUrl }));
      addToast('Avatar Selected!', 'Custom profile photo loaded. Click Save to persist.', 'info');
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile(formData);
    addToast('Profile Saved!', 'Your student profile changes were updated.', 'info');
  };

  const handleAddSkill = () => {
    if (!newSkill.trim()) return;
    setFormData((prev) => ({ ...prev, skills: [...prev.skills, newSkill.trim()] }));
    setNewSkill('');
  };

  const handleRemoveSkill = (sk) => {
    setFormData((prev) => ({ ...prev, skills: prev.skills.filter((s) => s !== sk) }));
  };

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-5xl mx-auto space-y-8">
      {/* Header Profile Card with Avatar Selector */}
      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-slate-800 flex flex-col sm:flex-row items-center sm:items-start gap-6 shadow-xl relative overflow-hidden">
        {/* Avatar Container with Upload Badge */}
        <div className="relative group shrink-0">
          <img
            src={formData.avatar}
            alt={formData.name}
            className="w-28 h-28 rounded-full object-cover border-4 border-accent-500/40 shadow-2xl bg-slate-950"
          />
          <label className="absolute bottom-0 right-0 p-2 rounded-full bg-accent-600 hover:bg-accent-500 text-white cursor-pointer shadow-lg transition-transform hover:scale-110">
            <Camera className="w-4 h-4" />
            <input type="file" accept="image/*" onChange={handleAvatarUpload} className="hidden" />
          </label>
        </div>

        <div className="space-y-2 text-center sm:text-left flex-1">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">{formData.name}</h1>
            <label className="px-3 py-1.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 text-xs font-semibold cursor-pointer inline-flex items-center gap-1.5 self-center sm:self-auto transition-colors">
              <Upload className="w-3.5 h-3.5 text-accent-400" />
              <span>Upload Custom Photo</span>
              <input type="file" accept="image/*" onChange={handleAvatarUpload} className="hidden" />
            </label>
          </div>

          <p className="text-xs sm:text-sm text-accent-400 font-semibold">{formData.role} • {formData.college}</p>
          <p className="text-xs text-slate-400 max-w-xl leading-relaxed">{formData.bio}</p>

          {/* Preset Avatars Selector */}
          <div className="pt-2">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Choose Avatar Style:</span>
            <div className="flex items-center justify-center sm:justify-start gap-2">
              {presetAvatars.map((av, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setFormData({ ...formData, avatar: av })}
                  className={`w-9 h-9 rounded-full border overflow-hidden p-0.5 transition-all ${
                    formData.avatar === av ? 'border-accent-500 scale-110 shadow-md' : 'border-slate-800 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={av} alt="Preset" className="w-full h-full rounded-full object-cover bg-slate-950" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Form Editor */}
      <form onSubmit={handleSave} className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
        <h3 className="font-bold text-white text-base border-b border-slate-800 pb-3 flex items-center gap-2">
          <User className="w-5 h-5 text-accent-400" /> Edit Student & Developer Details
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block text-slate-400 mb-1 font-semibold">Full Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:outline-none focus:border-accent-500"
            />
          </div>

          <div>
            <label className="block text-slate-400 mb-1 font-semibold">College / University</label>
            <input
              type="text"
              value={formData.college}
              onChange={(e) => setFormData({ ...formData, college: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:outline-none focus:border-accent-500"
            />
          </div>

          <div>
            <label className="block text-slate-400 mb-1 font-semibold">Engineering Branch</label>
            <input
              type="text"
              value={formData.branch}
              onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:outline-none focus:border-accent-500"
            />
          </div>

          <div>
            <label className="block text-slate-400 mb-1 font-semibold">Graduation Year</label>
            <input
              type="text"
              value={formData.graduationYear}
              onChange={(e) => setFormData({ ...formData, graduationYear: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:outline-none focus:border-accent-500"
            />
          </div>
        </div>

        {/* Skills Tag Editor */}
        <div className="space-y-3 pt-2">
          <label className="block text-slate-400 text-xs font-semibold">Technical Skills</label>
          <div className="flex flex-wrap gap-2">
            {formData.skills.map((sk) => (
              <span key={sk} className="px-3 py-1 rounded-xl bg-accent-500/10 text-accent-400 border border-accent-500/20 text-xs font-semibold flex items-center gap-1.5">
                {sk}
                <button type="button" onClick={() => handleRemoveSkill(sk)} className="hover:text-rose-400">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}
          </div>

          <div className="flex gap-2 max-w-sm pt-1">
            <input
              type="text"
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              placeholder="Add skill (e.g. Docker)..."
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-accent-500"
            />
            <button
              type="button"
              onClick={handleAddSkill}
              className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="pt-4 flex justify-end">
          <button
            type="submit"
            className="px-6 py-3 rounded-2xl bg-accent-600 hover:bg-accent-500 text-white font-bold text-xs shadow-lg shadow-accent-500/20 flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Save Profile Updates</span>
          </button>
        </div>
      </form>
    </div>
  );
}
