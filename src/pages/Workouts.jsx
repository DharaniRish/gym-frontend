import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api from '../utils/api';
import WorkoutPlanner from '../components/workout/WorkoutPlanner';
import WorkoutCard from '../components/workout/WorkoutCard';
import Loading from '../components/common/Loading';
import { FiArrowRight, FiPlus, FiPlayCircle, FiRefreshCw } from 'react-icons/fi';
import { FaBolt, FaBullseye, FaCalendarAlt, FaChartLine, FaDumbbell, FaFireAlt, FaWalking } from 'react-icons/fa';
import heroImage from '../assets/gym-hero.png';

const PROGRAMS = [
  {
    slug: 'strength-training',
    title: 'Strength Training',
    plannerGoal: 'muscle_gain',
    icon: FaDumbbell,
    iconStyle: 'bg-blue-500/15 text-blue-300 ring-blue-400/30',
    summary: 'Progressive lifting plans built around compound movements, weekly structure, and measurable performance.',
    focus: ['Squat, hinge, push, pull patterns', 'Progressive overload', 'Recovery-focused weekly splits'],
  },
  {
    slug: 'fat-loss',
    title: 'Fat Loss',
    plannerGoal: 'fat_loss',
    icon: FaFireAlt,
    iconStyle: 'bg-amber-500/15 text-amber-300 ring-amber-400/30',
    summary: 'High-output workouts that blend resistance training, conditioning, and consistency for calorie burn.',
    focus: ['Metabolic circuits', 'Lean muscle retention', 'Weekly calorie-burning structure'],
  },
  {
    slug: 'muscle-gain',
    title: 'Muscle Gain',
    plannerGoal: 'muscle_gain',
    icon: FaBolt,
    iconStyle: 'bg-primary-500/18 text-primary-200 ring-primary-400/35',
    summary: 'Hypertrophy-focused training with volume, tempo, and split planning for size and strength gains.',
    focus: ['Push/pull/legs structure', 'Volume progression', 'Accessory muscle focus'],
  },
  {
    slug: 'mobility',
    title: 'Mobility',
    plannerGoal: 'flexibility',
    icon: FaWalking,
    iconStyle: 'bg-emerald-500/15 text-emerald-300 ring-emerald-400/30',
    summary: 'Flexible movement work for better range, balance, posture, and pain-free training mechanics.',
    focus: ['Joint range of motion', 'Active flexibility', 'Warm-up and cooldown flows'],
  },
];

const Workouts = () => {
  const [searchParams] = useSearchParams();
  const selectedProgramSlug = searchParams.get('program');
  const selectedProgram = PROGRAMS.find((program) => program.slug === selectedProgramSlug);
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showPlanner, setShowPlanner] = useState(false);
  const [plannerGoal, setPlannerGoal] = useState(selectedProgram?.plannerGoal || 'fat_loss');
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    loadWorkouts();
  }, []);

  useEffect(() => {
    if (selectedProgram) {
      setPlannerGoal(selectedProgram.plannerGoal);
    }
  }, [selectedProgram]);

  const openPlanner = (goal) => {
    setPlannerGoal(goal);
    setShowPlanner(true);
  };

  const loadWorkouts = async () => {
    setLoadError('');
    try {
      const response = await api.get('/workouts');
      setWorkouts(response.data);
    } catch (error) {
      if (error.response?.status === 401) {
        setLoadError('Your session expired. Please sign in again to refresh workout data.');
      } else {
        setLoadError(error.response?.data?.message || 'Unable to load workouts right now.');
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading size="lg" />;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <section className="relative mb-10 overflow-hidden rounded-[2rem] border border-primary-500/25 bg-[#181818] shadow-luxury">
        <img src={heroImage} alt="Workout training" className="absolute inset-y-0 right-0 hidden h-full w-1/2 object-cover opacity-65 lg:block" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/90 to-[#080808]/40" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_18%,rgba(139,92,246,0.20),transparent_24rem),radial-gradient(circle_at_86%_82%,rgba(99,102,241,0.12),transparent_24rem)]" />
        <div className="relative flex flex-col lg:flex-row lg:items-end justify-between gap-8 p-6 sm:p-10 min-h-[300px]">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center rounded-full border border-primary-500/30 bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-widest text-primary-200 backdrop-blur">
              Training Zone
            </div>
            <h1 className="mb-4 text-4xl font-black uppercase tracking-tighter text-white sm:text-5xl">
              My <span className="text-primary-400">Workouts.</span>
            </h1>
            <p className="max-w-2xl text-sm font-semibold leading-relaxed text-slate-300 sm:text-base">
              Create personalized training plans, follow daily exercises, track progress, and complete sessions with confidence.
            </p>
          </div>

          <button onClick={() => setShowPlanner(!showPlanner)} className="btn-primary px-8 py-5 rounded-2xl shadow-glow">
            {showPlanner ? 'Close Planner' : <><FiPlus /> New Workout</>}
          </button>
        </div>
      </section>

      {loadError && (
        <div className="mb-8 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-amber-800 dark:border-amber-900/40 dark:bg-amber-900/10 dark:text-amber-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-black uppercase tracking-widest">Workout data needs refresh</p>
              <p className="text-sm font-semibold mt-1">{loadError}</p>
            </div>
            <button onClick={loadWorkouts} className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-3 text-xs font-black uppercase tracking-widest text-white hover:bg-amber-600">
              <FiRefreshCw /> Retry
            </button>
          </div>
        </div>
      )}

      {showPlanner && (
        <div className="mb-12 animate-fade-in-up">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-1 shadow-xl backdrop-blur-xl">
            <WorkoutPlanner initialGoal={plannerGoal} />
          </div>
        </div>
      )}

      <section className="mb-12">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-primary-400">Programs</p>
            <h2 className="mt-2 text-3xl font-black uppercase tracking-tighter text-white">
              {selectedProgram ? selectedProgram.title : 'Choose Your Training Path'}
            </h2>
          </div>
          <Link to="/diet?program=nutrition" className="btn-secondary rounded-full px-5 py-3">
            Nutrition Plan <FiArrowRight />
          </Link>
        </div>

        {selectedProgram && (
          <div className="mb-6 rounded-[2rem] border border-primary-500/25 bg-gradient-to-br from-[#181818] to-[#101010] p-6 shadow-luxury sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-3xl">
                <div className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 ring-1 shadow-glow ${selectedProgram.iconStyle}`}>
                  <selectedProgram.icon size={25} />
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tighter text-white">{selectedProgram.title}</h3>
                <p className="mt-3 text-sm font-semibold leading-relaxed text-slate-300">{selectedProgram.summary}</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {selectedProgram.focus.map((item) => (
                    <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-xs font-black uppercase tracking-widest text-slate-400">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
              <button onClick={() => openPlanner(selectedProgram.plannerGoal)} className="btn-primary shrink-0 rounded-2xl px-7 py-4">
                Start {selectedProgram.title} <FiArrowRight />
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROGRAMS.map((program) => (
            <Link
              key={program.slug}
              to={`/workouts?program=${program.slug}`}
              className={`group rounded-2xl border p-5 transition-all ${
                selectedProgramSlug === program.slug
                  ? 'border-primary-500/60 bg-primary-500/10 shadow-glow'
                  : 'border-white/10 bg-white/5 hover:border-primary-500/40 hover:bg-white/10'
              }`}
            >
              <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 ring-1 ${program.iconStyle}`}>
                <program.icon size={21} />
              </div>
              <h3 className="text-base font-black uppercase tracking-tight text-white">{program.title}</h3>
              <p className="mt-2 line-clamp-3 text-xs font-semibold leading-relaxed text-slate-400">{program.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      {!showPlanner && workouts.length === 0 ? (
        <div className="mx-auto max-w-4xl rounded-[2rem] border border-white/10 bg-white/5 px-8 py-24 text-center shadow-glass backdrop-blur-xl">
          <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-3xl bg-primary-600/20 text-primary-300 shadow-glow">
            <FiPlayCircle size={46} />
          </div>
          <h3 className="mb-5 text-4xl font-black uppercase tracking-tighter text-white">
            Build Your <span className="text-primary-500">First Plan.</span>
          </h3>
          <p className="mx-auto mb-10 max-w-2xl text-sm font-bold uppercase leading-relaxed tracking-[0.18em] text-slate-400">
            Choose your goal, available days, and body stats. We will create a gym-ready weekly split for you.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
            {[
              { label: 'Goal Based', icon: FaBullseye },
              { label: 'Weekly Split', icon: FaCalendarAlt },
              { label: 'Track Progress', icon: FaChartLine },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <item.icon className="mx-auto mb-3 text-primary-500" size={22} />
                <p className="text-xs font-black uppercase tracking-widest text-slate-500">{item.label}</p>
              </div>
            ))}
          </div>
          <button onClick={() => setShowPlanner(true)} className="btn-primary px-10 py-5 rounded-2xl shadow-glow">
            <FiPlus size={20} /> Create First Workout
          </button>
        </div>
      ) : (
        !showPlanner && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {workouts.map((workout) => (
              <div key={workout._id} className="animate-fade-in-up">
                <WorkoutCard workout={workout} />
              </div>
            ))}
          </div>
        )
      )}
    </div>
  );
};

export default Workouts;
