import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-hot-toast';
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff, FiArrowRight, FiAlertCircle, FiActivity } from 'react-icons/fi';
import trainerRegisterHero from '../../assets/trainer-register-hero.png';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'member',
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [registerError, setRegisterError] = useState(null);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setRegisterError(null);
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      name: formData.name.trim(),
      email: formData.email.trim().toLowerCase(),
    };

    if (!payload.name || !payload.email || !payload.password) {
      toast.error('All fields are required');
      return;
    }

    if (payload.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    const result = await register(payload);
    setLoading(false);

    if (result?.success) {
      toast.success('Account created successfully!');
      navigate('/dashboard');
      return;
    }

    setRegisterError(result);
    toast.error(result?.message || 'Registration failed');
  };

  return (
    <div className="relative min-h-[125vh] overflow-hidden bg-slate-50 dark:bg-slate-950">
      <div className="absolute left-4 top-4 z-20 sm:left-6 sm:top-6">
        <Link to="/" className="flex items-center gap-2 text-[10px] sm:text-xs font-black uppercase tracking-widest text-slate-400 hover:text-primary-500 transition-colors group">
          <div className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-900 flex items-center justify-center group-hover:bg-primary-500 group-hover:text-white transition-all">
            <FiArrowRight className="rotate-180" size={14} />
          </div>
          Home
        </Link>
      </div>

      <div className="min-h-[125vh] w-full">
        <div className="grid min-h-[125vh] w-full lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative min-h-[52.5vh] overflow-hidden bg-slate-900 sm:min-h-[62.5vh] lg:min-h-[125vh]">
            <img
              src={trainerRegisterHero}
              alt="Gym trainer coaching with dumbbells in a modern fitness studio"
              className="absolute inset-0 h-full w-full object-cover object-[36%_center]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/60 to-slate-950/20" />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-emerald-950/95 to-transparent" />

            <div className="relative flex h-full min-h-[52.5vh] flex-col justify-between p-5 pt-16 text-white sm:min-h-[62.5vh] sm:p-8 sm:pt-20 lg:min-h-[125vh]">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] backdrop-blur-md">
                Trainer Ready
              </div>

              <div className="max-w-sm rounded-[1.75rem] border border-white/20 bg-slate-950/80 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
                <p className="mb-3 text-xs font-black uppercase tracking-[0.22em] text-lime-200">Build stronger routines</p>
                <h1 className="text-3xl font-black leading-tight text-white sm:text-5xl">
                  Train clients with confidence.
                </h1>
                <div className="mt-6 grid grid-cols-3 gap-3">
                  <div className="rounded-2xl border border-white/20 bg-white/20 p-3 backdrop-blur-md">
                    <p className="text-xl font-black text-white">1:1</p>
                    <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-white/90">Coaching</p>
                  </div>
                  <div className="rounded-2xl border border-white/20 bg-white/20 p-3 backdrop-blur-md">
                    <p className="text-xl font-black text-white">24/7</p>
                    <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-white/90">Tracking</p>
                  </div>
                  <div className="rounded-2xl border border-white/20 bg-white/20 p-3 backdrop-blur-md">
                    <p className="text-xl font-black text-white">Pro</p>
                    <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-white/90">Plans</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative flex min-h-[125vh] w-full items-center justify-center overflow-hidden bg-slate-50 px-4 py-12 dark:bg-slate-950 sm:px-8">
            <img
              src={trainerRegisterHero}
              alt=""
              className="absolute inset-0 h-full w-full object-cover object-[36%_center] opacity-20 lg:hidden"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-white/90 to-primary-50/90 dark:from-slate-950/95 dark:via-slate-950/90 dark:to-slate-900/95 lg:bg-[radial-gradient(circle_at_top,_rgba(123,77,255,0.14),_transparent_34rem)] dark:lg:bg-[radial-gradient(circle_at_top,_rgba(123,77,255,0.08),_transparent_34rem)]" />
            <div className="relative w-full max-w-md">
            <div className="mb-5 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-xl shadow-primary-500/20 dark:bg-white dark:text-slate-950">
                <FiActivity size={24} />
              </div>
              <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-2 tracking-tighter">
                Create An <span className="text-primary-500">Account.</span>
              </h2>
              <p className="text-[10px] sm:text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest leading-relaxed">
                Join the community today.
              </p>
            </div>

            <div className="relative overflow-hidden rounded-[1.5rem] border border-white/80 bg-white/90 p-5 shadow-2xl shadow-slate-300/60 backdrop-blur-xl dark:border-slate-700/50 dark:bg-slate-900/90 dark:shadow-none sm:p-7">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary-500 via-indigo-400 to-slate-900" />
              <form className="space-y-3" onSubmit={handleSubmit}>
                {registerError?.code === 'USER_EXISTS' && (
                  <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 shadow-sm dark:border-amber-800/40 dark:bg-amber-900/20">
                    <div className="flex items-start gap-3">
                      <FiAlertCircle className="mt-0.5 flex-shrink-0 text-amber-600 dark:text-amber-300" size={18} />
                      <div>
                        <p className="text-sm font-black text-amber-800 uppercase tracking-[0.08em] dark:text-amber-300">Account already exists</p>
                        <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-amber-100">
                          This email is already registered. Sign in with this email or use a different email address.
                        </p>
                        <Link
                          to="/login"
                          className="mt-3 inline-flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2 text-xs font-black uppercase tracking-[0.08em] text-slate-950 shadow-sm hover:bg-amber-400"
                        >
                          Sign In <FiArrowRight />
                        </Link>
                      </div>
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Full Name</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary-500 transition-colors">
                      <FiUser size={18} />
                    </div>
                    <input
                      name="name"
                      type="text"
                      placeholder="Your Name"
                      required
                        className="w-full pl-14 pr-5 py-4 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-500/50 dark:text-white dark:placeholder-slate-500 transition-all font-sans text-sm font-bold"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Email Address</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary-500 transition-colors">
                      <FiMail size={18} />
                    </div>
                    <input
                      name="email"
                      type="email"
                      placeholder="your@email.com"
                      required
                        className="w-full pl-14 pr-5 py-4 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-500/50 dark:text-white dark:placeholder-slate-500 transition-all font-sans text-sm font-bold"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Password</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary-500 transition-colors">
                      <FiLock size={18} />
                    </div>
                    <input
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter password"
                      required
                        className="w-full pl-14 pr-12 py-4 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-500/50 dark:text-white dark:placeholder-slate-500 transition-all font-sans text-sm font-bold"
                      value={formData.password}
                      onChange={handleChange}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-5 flex items-center text-slate-400 hover:text-primary-500 transition-colors focus:outline-none"
                    >
                      {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-4">I am a...</label>
                  <div className="relative group">
                    <select
                      name="role"
                        className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-500/50 dark:text-white appearance-none font-sans text-sm font-bold uppercase tracking-widest cursor-pointer group-hover:bg-slate-100 dark:group-hover:bg-slate-700 transition-colors"
                      value={formData.role}
                      onChange={handleChange}
                    >
                      <option value="member">Member</option>
                      <option value="trainer">Trainer</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center px-5 pointer-events-none text-slate-400 group-focus-within:text-primary-500 transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7"></path></svg>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center py-3 bg-gradient-to-r from-slate-950 via-primary-600 to-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-primary-500/25 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary-500/30 active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <span className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                  ) : (
                    <span className="flex items-center">
                      Create Account <FiArrowRight className="ml-2" />
                    </span>
                  )}
                </button>
              </form>
            </div>

            <div className="mt-6 text-center">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Already have an account?{' '}
                <Link to="/login" className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline">
                  Sign In
                </Link>
              </p>
            </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
