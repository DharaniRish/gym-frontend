import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { toast } from 'react-hot-toast';
import { FITNESS_GOAL_LABELS } from '../utils/constants';
import Leaderboard from '../components/gamification/Leaderboard';
import Badges from '../components/gamification/Badges';
import { FiUser, FiAward, FiBarChart2, FiCreditCard, FiTrendingUp } from 'react-icons/fi';
import plansHero from '../assets/plans-membership-hero.png';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    height: user?.profile?.height || '',
    weight: user?.profile?.weight || '',
    age: user?.profile?.age || '',
    fitnessGoal: user?.profile?.fitnessGoal || 'general',
    bio: user?.profile?.bio || '',
  });
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await api.put('/users/profile', formData);
      updateUser(response.data.user);
      toast.success('Profile updated!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: 'profile', label: 'My Details', icon: FiUser },
    { id: 'badges', label: 'Achievements', icon: FiAward },
    { id: 'leaderboard', label: 'Leaderboard', icon: FiBarChart2 },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <section className="relative mb-10 overflow-hidden rounded-[2rem] border border-primary-500/25 bg-[#181818] shadow-luxury">
        <img src={plansHero} alt="Account dashboard fitness membership" className="absolute inset-0 h-full w-full object-cover opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/90 to-[#080808]/50" />
        <div className="relative grid gap-8 p-7 sm:p-10 lg:grid-cols-[1fr_0.9fr] lg:p-12">
          <div>
            <p className="mb-4 text-[11px] font-black uppercase tracking-[0.28em] text-primary-300">Account Dashboard</p>
            <h1 className="text-4xl font-black text-white sm:text-6xl">Profile, progress, and membership.</h1>
            <p className="mt-5 max-w-2xl text-sm font-semibold leading-relaxed text-slate-300">
              Update your goals, review training activity, and keep your subscription details client-ready.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[1.5rem] border border-white/10 bg-white/10 p-5 backdrop-blur-xl">
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Level</p>
              <p className="mt-2 text-4xl font-black text-white">{user?.gamification?.level || 1}</p>
            </div>
            <div className="rounded-[1.5rem] border border-white/10 bg-white/10 p-5 backdrop-blur-xl">
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Streak</p>
              <p className="mt-2 text-4xl font-black text-primary-300">{user?.gamification?.attendanceStreak || 0}d</p>
            </div>
            <div className="rounded-[1.5rem] border border-white/10 bg-white/10 p-5 backdrop-blur-xl sm:col-span-2">
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Membership</p>
              <p className="mt-2 text-xl font-black text-white">{user?.membership?.status || 'Ready to activate'}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="mb-8 grid gap-5 md:grid-cols-3">
        {[
          { label: 'Workout Progress', value: `${user?.gamification?.totalPoints || 0} pts`, icon: FiTrendingUp },
          { label: 'Payment Status', value: user?.membership?.status || 'No active plan', icon: FiCreditCard },
          { label: 'Fitness Goal', value: FITNESS_GOAL_LABELS[formData.fitnessGoal] || 'General', icon: FiAward },
        ].map((item) => (
          <div key={item.label} className="flex h-full items-center gap-4 rounded-[1.5rem] border border-white/10 bg-white/5 p-6 shadow-glass backdrop-blur-xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-600/20 text-primary-300">
              <item.icon size={22} />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">{item.label}</p>
              <p className="mt-1 text-lg font-black text-white">{item.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 space-y-3">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-4 px-6 py-4 text-xs font-black uppercase tracking-widest rounded-2xl transition-all border ${activeTab === tab.id
                ? 'bg-primary-600 border-primary-500 text-white shadow-glow'
                : 'text-slate-400 border-white/10 bg-white/5 hover:bg-white/10'
                }`}
            >
              <tab.icon size={20} />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="lg:col-span-3">
          {activeTab === 'profile' && (
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-glass backdrop-blur-xl sm:p-10">
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Name</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} className="input-field" required />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Fitness Goal</label>
                    <select name="fitnessGoal" value={formData.fitnessGoal} onChange={handleChange} className="input-field">
                      {Object.entries(FITNESS_GOAL_LABELS).map(([value, label]) => (
                        <option key={value} value={value}>{label}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div>
                    <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Height (cm)</label>
                    <input type="number" name="height" value={formData.height} onChange={handleChange} className="input-field" />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Weight (kg)</label>
                    <input type="number" name="weight" value={formData.weight} onChange={handleChange} className="input-field" />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Age</label>
                    <input type="number" name="age" value={formData.age} onChange={handleChange} className="input-field" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-4">About You</label>
                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    className="input-field min-h-[150px] resize-none"
                    placeholder="Tell your trainer about your goals, injuries, schedule, or preferences..."
                  />
                </div>

                <div className="flex justify-end pt-8 border-t border-slate-50 dark:border-slate-700/50">
                  <button type="submit" disabled={loading} className="btn-primary w-full sm:w-auto px-10 py-4 rounded-2xl shadow-glow">
                    {loading ? 'Saving...' : 'Save Profile'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {activeTab === 'badges' && <Badges />}
          {activeTab === 'leaderboard' && <Leaderboard />}
        </div>
      </div>
    </div>
  );
};

export default Profile;
