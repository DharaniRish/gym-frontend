import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { FiTrendingUp, FiCheckCircle, FiChevronRight, FiClock, FiCalendar } from 'react-icons/fi';
import { FaAppleAlt, FaChartLine, FaDumbbell, FaFireAlt, FaMedal, FaUserAlt, FaVideo } from 'react-icons/fa';
import { toast } from 'react-hot-toast';
import Loading from '../common/Loading';
import heroImage from '../../assets/gym-hero.png';

const MemberDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const response = await api.get('/users/stats');
      setStats(response.data);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to load your dashboard');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading size="lg" />;

  const chartData = [
    { name: 'MON', val: stats?.totalCaloriesBurned ? Math.round(stats.totalCaloriesBurned * 0.8) : 120 },
    { name: 'TUE', val: stats?.totalCaloriesBurned ? Math.round(stats.totalCaloriesBurned * 0.9) : 180 },
    { name: 'WED', val: stats?.totalCaloriesBurned || 240 },
    { name: 'THU', val: 160 },
    { name: 'FRI', val: 220 },
    { name: 'SAT', val: 90 },
    { name: 'SUN', val: 140 },
  ];

  const quickActions = [
    { label: 'Start Workout', desc: 'Build or open your training plan', path: '/workouts', icon: FaDumbbell },
    { label: 'Diet Plan', desc: 'Meals, calories, snacks, and timing', path: '/diet', icon: FaAppleAlt },
    { label: 'Exercise Videos', desc: 'Learn form with guided videos', path: '/exercises', icon: FaVideo },
    { label: 'My Profile', desc: 'Update goals and body details', path: '/profile', icon: FaUserAlt },
  ];

  const todayPlan = [
    {
      time: '07:30 AM',
      title: 'Protein Breakfast',
      detail: 'Oats, yogurt, fruit',
      category: 'Morning fuel',
      visual: '🥣',
      color: 'from-amber-50 to-orange-50 border-amber-100 text-amber-700',
    },
    {
      time: '06:00 PM',
      title: 'Push Strength',
      detail: 'Chest, shoulders, triceps',
      category: 'Workout session',
      visual: '🏋️',
      color: 'from-emerald-50 to-lime-50 border-emerald-100 text-emerald-700',
    },
    {
      time: '08:30 PM',
      title: 'Recovery Dinner',
      detail: 'Lean protein and carbs',
      category: 'Recovery meal',
      visual: '🥗',
      color: 'from-lime-50 to-green-50 border-lime-100 text-lime-700',
    },
  ];

  const weeklySplit = [
    { day: 'Mon', focus: 'Push', active: true },
    { day: 'Tue', focus: 'Cardio', active: false },
    { day: 'Wed', focus: 'Pull', active: true },
    { day: 'Thu', focus: 'Mobility', active: false },
    { day: 'Fri', focus: 'Legs', active: true },
    { day: 'Sat', focus: 'Core', active: false },
    { day: 'Sun', focus: 'Rest', active: false },
  ];

  const StatCard = ({ title, value, subtext, icon: Icon, accentColor }) => (
    <div className="premium-card premium-card-hover p-6 group">
      <div className="flex justify-between items-start gap-4">
        <div>
          <p className="font-tech text-[11px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.24em] mb-3">{title}</p>
          <h3 className="text-3xl sm:text-4xl font-black text-slate-950 dark:text-white tracking-tight mb-2">{value}</h3>
          <p className="font-tech text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em]">{subtext}</p>
        </div>
        <div className={`p-4 rounded-2xl bg-gradient-to-br from-white to-primary-50 border border-primary-100 transition-all group-hover:scale-110 group-hover:shadow-glow shadow-sm dark:from-slate-800 dark:to-slate-900 dark:border-slate-700 ${accentColor}`}>
          <Icon size={23} />
        </div>
      </div>
    </div>
  );

  return (
    <div className="ambient-dashboard mx-auto max-w-7xl px-4 py-12 font-tech animate-fade-in sm:px-6 lg:px-8">
      <section className="relative mb-12 overflow-hidden rounded-[2.5rem] border border-primary-500/25 bg-[#181818] shadow-luxury">
        <img src={heroImage} alt="Member workout training session" className="absolute inset-y-0 right-0 hidden h-full w-[58%] object-cover opacity-70 lg:block" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/90 to-[#080808]/40" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_14%,rgba(139,92,246,0.20),transparent_24rem),radial-gradient(circle_at_82%_82%,rgba(99,102,241,0.12),transparent_22rem)]" />
        <div className="relative grid lg:grid-cols-[1.05fr_0.95fr] gap-10 p-7 sm:p-12 lg:p-14 min-h-[430px] items-end">
          <div>
            <div className="inline-flex items-center px-4 py-2 bg-white/90 text-primary-600 text-[11px] font-black uppercase tracking-[0.24em] rounded-full mb-7 border border-primary-100 backdrop-blur dark:bg-slate-800/50 dark:text-primary-300 dark:border-slate-700">
              Member Dashboard
            </div>
            <h1 className="hero-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-950 dark:text-white mb-6 leading-[0.98]">
              Welcome back, <span className="text-primary-600 dark:text-violet-300">{user?.name?.split(' ')[0] || 'Athlete'}.</span>
            </h1>
            <p className="max-w-2xl text-sm sm:text-base font-semibold text-slate-600 dark:text-slate-200 leading-relaxed tracking-normal">
              Your workouts, nutrition, progress, and coaching support are ready. Pick your next action and keep the momentum moving.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <Link to="/workouts" className="btn-primary rounded-2xl px-7 py-4 shadow-glow">Start Training <FiChevronRight /></Link>
              <Link to="/diet" className="btn-secondary rounded-2xl px-7 py-4">View Diet Plan</Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 self-end lg:pl-6">
            <div className="rounded-[1.75rem] border border-white/10 bg-white/10 p-6 shadow-xl backdrop-blur-2xl">
              <p className="text-[10px] font-black uppercase tracking-widest text-primary-200 mb-2">Streak</p>
              <p className="text-3xl font-black text-slate-950 dark:text-white">{stats?.attendanceStreak || 0}<span className="text-sm ml-1 text-slate-500 dark:text-slate-200">days</span></p>
            </div>
            <div className="rounded-[1.75rem] border border-white/10 bg-white/10 p-6 shadow-xl backdrop-blur-2xl">
              <p className="text-[10px] font-black uppercase tracking-widest text-primary-200 mb-2">Level</p>
              <p className="text-3xl font-black text-slate-950 dark:text-white">{stats?.level || 1}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <StatCard title="Fitness Score" value={stats?.fitnessScore || 84} subtext="Keep improving" icon={FaChartLine} accentColor="text-primary-500" />
        <StatCard title="Reward Points" value={stats?.totalPoints || 0} subtext="Earn more each session" icon={FaMedal} accentColor="text-amber-500" />
        <StatCard title="Current Streak" value={`${stats?.attendanceStreak || 0}d`} subtext="Consistency count" icon={FaFireAlt} accentColor="text-secondary-500" />
        <StatCard title="Training Level" value={stats?.level || 1} subtext="Member progress" icon={FaDumbbell} accentColor="text-primary-400" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
        <div className="lg:col-span-2 premium-card premium-card-hover p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h3 className="text-2xl font-black text-slate-950 dark:text-white tracking-tight">Weekly Activity</h3>
              <p className="font-tech text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-[0.24em] mt-2">Calories burned estimate</p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-2 text-xs font-black uppercase tracking-widest text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-200">
              <FiCheckCircle /> On Track
            </div>
          </div>
          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7B4DFF" stopOpacity={0.32} />
                    <stop offset="95%" stopColor="#7B4DFF" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} opacity={0.16} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} fontWeight="900" tickLine={false} axisLine={false} dy={10} />
                <YAxis hide />
                <Tooltip contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '12px', boxShadow: '0 18px 45px rgba(50, 38, 99, 0.12)' }} />
                <Area type="monotone" dataKey="val" stroke="#7B4DFF" strokeWidth={5} fillOpacity={1} fill="url(#chartGrad)" animationDuration={1800} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="premium-card premium-card-hover p-6 sm:p-8">
          <h3 className="text-2xl font-black text-slate-950 dark:text-white mb-6 tracking-tight">Body Snapshot</h3>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between items-end mb-3">
                <p className="text-xs font-black text-slate-400 dark:text-slate-300 uppercase tracking-widest">BMI</p>
                <p className="text-3xl font-black text-primary-500 tabular-nums">{stats?.bmi || '22.4'}</p>
              </div>
              <div className="h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200 dark:bg-emerald-950 dark:border-emerald-800">
                <div className="h-full bg-primary-500 transition-all duration-1500 shadow-glow" style={{ width: `${Math.min((stats?.bmi || 22.4) * 2.5, 100)}%` }} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-5 bg-white/70 rounded-2xl border border-white shadow-sm dark:bg-slate-900/80 dark:border-slate-700">
                <p className="text-xs font-black text-slate-400 dark:text-slate-300 uppercase tracking-widest mb-2">Weight</p>
                <p className="text-2xl font-black text-slate-950 dark:text-white">{stats?.weight || '78'}<span className="text-xs ml-1 opacity-50">kg</span></p>
              </div>
              <div className="p-5 bg-white/70 rounded-2xl border border-white shadow-sm dark:bg-slate-900/80 dark:border-slate-700">
                <p className="text-xs font-black text-slate-400 dark:text-slate-300 uppercase tracking-widest mb-2">Done</p>
                <p className="text-2xl font-black text-slate-950 dark:text-white">{stats?.completedWorkouts || 12}</p>
              </div>
            </div>
            <Link to="/profile" className="btn-primary w-full py-4 rounded-2xl shadow-glow">Update Profile</Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
        <section className="lg:col-span-2 premium-card premium-card-hover p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4 mb-7">
            <div>
              <h3 className="text-2xl font-black text-slate-950 dark:text-white tracking-tight">Today&apos;s Game Plan</h3>
              <p className="font-tech text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-[0.24em] mt-2">Training, food, and recovery schedule</p>
            </div>
            <FiCalendar className="text-primary-500" size={24} />
          </div>

          <div className="space-y-4">
            {todayPlan.map((item) => (
              <div key={item.title} className="flex items-center gap-4 rounded-2xl border border-white/80 bg-white/70 p-4 shadow-sm backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-emerald-100 hover:shadow-premium dark:border-slate-700/70 dark:bg-slate-800/70 dark:hover:border-primary-500/50">
                <div className={`flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-2xl border bg-gradient-to-br text-3xl shadow-sm ${item.color}`}>
                  <span aria-hidden="true">{item.visual}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex flex-wrap items-center gap-2">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-400 flex items-center gap-2"><FiClock /> {item.time}</p>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[9px] font-black uppercase tracking-widest text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-200">{item.category}</span>
                  </div>
                  <h4 className="text-base font-black text-slate-950 dark:text-white mt-1">{item.title}</h4>
                  <p className="text-sm font-semibold text-slate-500 dark:text-slate-300">{item.detail}</p>
                </div>
                <FiChevronRight className="text-slate-300 dark:text-slate-600" />
              </div>
            ))}
          </div>
        </section>

        <section className="bg-gradient-to-br from-secondary-50 via-white to-primary-50 border border-white rounded-[2rem] p-6 sm:p-8 shadow-luxury overflow-hidden relative dark:border-slate-700/50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-950">
          <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-secondary-300/30 blur-3xl" />
          <div className="relative">
            <div className="inline-flex rounded-full border border-secondary-100 bg-white/70 px-4 py-2 text-[10px] font-black uppercase tracking-widest text-secondary-600 mb-6 dark:bg-slate-800/50 dark:border-slate-700 dark:text-teal-300">Weekly Focus</div>
            <h3 className="text-2xl font-black text-slate-950 dark:text-white mb-3">7-Day Challenge</h3>
            <p className="text-sm font-semibold text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
              Complete 3 workouts, hit your diet checklist 5 times, and update your profile stats this week.
            </p>
            <div className="space-y-4">
              {['3 workouts', '5 diet check-ins', '1 profile update'].map((goal, index) => (
                <div key={goal}>
                  <div className="flex justify-between text-xs font-black uppercase tracking-widest mb-2">
                    <span className="text-slate-500 dark:text-slate-400">{goal}</span>
                    <span className="text-primary-600">{index === 0 ? '67%' : index === 1 ? '40%' : '0%'}</span>
                  </div>
                  <div className="h-2 rounded-full bg-white overflow-hidden border border-slate-100 dark:bg-slate-900 dark:border-slate-700">
                    <div className="h-full rounded-full bg-gradient-to-r from-primary-500 to-secondary-500" style={{ width: index === 0 ? '67%' : index === 1 ? '40%' : '0%' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <section className="premium-card premium-card-hover p-6 sm:p-8 mb-10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-7">
          <div>
            <h3 className="text-2xl font-black text-slate-950 dark:text-white tracking-tight">Weekly Training Split</h3>
            <p className="font-tech text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-[0.24em] mt-2">A simple rhythm for consistent progress</p>
          </div>
          <Link to="/workouts" className="text-xs font-black uppercase tracking-widest text-primary-500 hover:text-primary-600 inline-flex items-center gap-2">Edit Plan <FiChevronRight /></Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {weeklySplit.map((item) => (
            <div key={item.day} className={`rounded-2xl border p-4 text-center transition-all ${item.active ? 'border-primary-200 bg-primary-500 text-white shadow-glow' : 'border-white bg-white/70 text-slate-500 shadow-sm dark:border-slate-700/70 dark:bg-slate-800/70 dark:text-slate-300'}`}>
              <p className="text-xs font-black uppercase tracking-widest">{item.day}</p>
              <p className="text-sm font-black mt-2 uppercase">{item.focus}</p>
            </div>
          ))}
        </div>
      </section>

      <h3 className="font-tech text-xs font-black text-slate-400 dark:text-slate-400 uppercase tracking-[0.3em] mb-5">Quick Actions</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {quickActions.map((action) => (
          <Link key={action.path} to={action.path} className="group premium-card premium-card-hover p-6 text-left">
            <div className="w-12 h-12 bg-gradient-to-br from-white to-primary-50 rounded-2xl flex items-center justify-center mb-6 border border-primary-100 text-primary-500 group-hover:scale-110 group-hover:shadow-glow transition-transform dark:from-slate-800 dark:to-slate-900 dark:border-slate-700">
              <action.icon size={22} />
            </div>
            <div className="flex items-center justify-between gap-3">
              <div>
                <span className="block font-black text-slate-950 dark:text-white text-sm uppercase tracking-widest">{action.label}</span>
                  <span className="text-xs font-bold text-slate-400 dark:text-slate-400 mt-2 block leading-relaxed">{action.desc}</span>
              </div>
              <FiChevronRight className="text-slate-300 group-hover:text-primary-500 transition-colors flex-shrink-0" size={20} />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default MemberDashboard;
