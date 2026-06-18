import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FiArrowRight, FiEye, FiEyeOff, FiLock, FiMail, FiShield } from 'react-icons/fi';
import { toast } from 'react-hot-toast';
import trainerLoginHero from '../../assets/trainer-login-hero.png';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const result = await login(formData.email, formData.password);
    setLoading(false);

    if (result.success) {
      toast.success('Welcome back!');
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white">
      <div className="grid min-h-screen lg:grid-cols-[0.95fr_1.05fr]">
        <div className="relative flex items-center justify-center px-5 py-16 sm:px-8 lg:px-12">
          <Link to="/" className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] font-black uppercase tracking-widest text-slate-300 hover:text-white">
            <FiArrowRight className="rotate-180" /> Home
          </Link>

          <div className="w-full max-w-md">
            <div className="mb-8">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-600 shadow-glow">
                <FiShield size={25} />
              </div>
              <p className="mb-3 text-[11px] font-black uppercase tracking-[0.28em] text-primary-300">Secure member access</p>
              <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl">Welcome back.</h1>
              <p className="mt-4 text-sm font-semibold leading-relaxed text-slate-400">
                Sign in to manage workouts, diet plans, trainer updates, and progress tracking.
              </p>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-glass backdrop-blur-2xl sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="mb-3 block text-xs font-black uppercase tracking-widest text-slate-400">Email Address</label>
                  <div className="relative">
                    <FiMail className="absolute left-5 top-1/2 -translate-y-1/2 text-primary-300" />
                    <input
                      name="email"
                      type="email"
                      placeholder="your@email.com"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="input-field pl-14"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-3 block text-xs font-black uppercase tracking-widest text-slate-400">Password</label>
                  <div className="relative">
                    <FiLock className="absolute left-5 top-1/2 -translate-y-1/2 text-primary-300" />
                    <input
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter password"
                      required
                      value={formData.password}
                      onChange={handleChange}
                      className="input-field pl-14 pr-14"
                    />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white">
                      {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                    </button>
                  </div>
                </div>

                <button type="submit" disabled={loading} className="btn-primary w-full rounded-2xl py-4">
                  {loading ? <span className="h-5 w-5 rounded-full border-2 border-white/30 border-t-white animate-spin" /> : <>Sign In <FiArrowRight /></>}
                </button>
              </form>
            </div>

            <p className="mt-6 text-center text-sm font-semibold text-slate-400">
              New to Gymverse? <Link to="/register" className="font-black text-primary-300 hover:text-primary-200">Create Account</Link>
            </p>
          </div>
        </div>

        <div className="relative hidden min-h-screen overflow-hidden lg:block">
          <img src={trainerLoginHero} alt="Fitness lifestyle training in a premium gym" className="h-full w-full object-cover object-[38%_center]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/40" />
          <div className="absolute bottom-10 left-10 max-w-lg rounded-[2rem] border border-white/10 bg-[#181818]/70 p-8 shadow-luxury backdrop-blur-xl">
            <p className="text-[11px] font-black uppercase tracking-[0.28em] text-secondary-300 drop-shadow-[0_0_10px_rgba(139,92,246,0.45)]">Elite coaching access</p>
            <h2 className="mt-4 text-4xl font-black text-white">Train with structure. Return with momentum.</h2>
            <p className="mt-4 text-sm font-semibold leading-relaxed text-slate-300">Your plans, sessions, and progress stay connected in one professional fitness workspace.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
