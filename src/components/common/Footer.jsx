import { Link } from 'react-router-dom';
import { FiArrowRight, FiFacebook, FiInstagram, FiMail, FiMapPin, FiPhone, FiTwitter, FiYoutube } from 'react-icons/fi';
import { FaDumbbell } from 'react-icons/fa';

const Footer = () => {
  const year = new Date().getFullYear();
  const quickLinks = [
    { label: 'Dashboard', to: '/dashboard' },
    { label: 'Workouts', to: '/workouts' },
    { label: 'Memberships', to: '/plans' },
    { label: 'Trainers', to: '/trainers' },
    { label: 'Contact', to: '/contact' },
  ];
  const supportLinks = [
    { label: 'Help Center', to: '/help-center' },
    { label: 'Privacy Policy', to: '/privacy-policy' },
    { label: 'Terms', to: '/terms-and-conditions' },
    { label: 'Cancellation', to: '/cancellation' },
  ];
  const programLinks = [
    { label: 'Strength Training', to: '/workouts?program=strength-training' },
    { label: 'Fat Loss', to: '/workouts?program=fat-loss' },
    { label: 'Muscle Gain', to: '/workouts?program=muscle-gain' },
    { label: 'Mobility', to: '/workouts?program=mobility' },
    { label: 'Nutrition', to: '/diet?program=nutrition' },
  ];

  return (
    <footer className="border-t border-white/10 bg-[#080808] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <div className="mb-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative overflow-hidden rounded-[2rem] border border-primary-500/25 bg-gradient-to-br from-[#181818] via-[#111111] to-primary-950/70 p-8 shadow-luxury sm:p-10">
            <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-primary-500/20 blur-3xl" />
            <div className="absolute bottom-0 left-10 h-24 w-24 rounded-full bg-secondary-400/10 blur-2xl" />
            <div className="relative">
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-primary-400/40 bg-primary-600 text-white shadow-glow">
                  <FaDumbbell size={23} />
                </div>
                <div>
                  <h3 className="text-2xl font-black tracking-tight text-white">GYMVERSE</h3>
                  <p className="text-[10px] font-black uppercase tracking-[0.28em] text-primary-300">Premium Fitness Platform</p>
                </div>
              </div>
              <p className="max-w-2xl text-sm font-semibold leading-relaxed text-slate-300 sm:text-base">
                High-performance workout planning, trainer support, membership tools, and progress tracking in one client-ready gym experience.
              </p>
              <Link to="/register" className="btn-primary mt-7 rounded-full px-6 py-3">
                Start Training <FiArrowRight />
              </Link>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-glass backdrop-blur-xl sm:p-10">
            <h4 className="mb-4 text-xl font-black text-white">Contact Gymverse</h4>
            <div className="space-y-4 text-sm font-semibold">
              <a href="mailto:support@gymverse.com" className="flex items-center gap-3 hover:text-primary-300">
                <FiMail className="text-primary-400" /> support@gymverse.com
              </a>
              <a href="tel:+918148893144" className="flex items-center gap-3 hover:text-primary-300">
                <FiPhone className="text-primary-400" /> +91 8148893144
              </a>
              <p className="flex items-center gap-3">
                <FiMapPin className="text-primary-400" /> Chennai, Tamil Nadu
              </p>
            </div>
            <div className="mt-7 flex gap-3">
              {[FiInstagram, FiYoutube, FiTwitter, FiFacebook].map((Icon, index) => (
                <a key={index} href="#social" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-all hover:border-primary-500/50 hover:text-primary-300">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h4 className="mb-4 text-sm font-black uppercase tracking-widest text-white">Quick Links</h4>
            <ul className="space-y-3 text-sm font-semibold">
              {quickLinks.map((link) => (
                <li key={link.label}><Link to={link.to} className="hover:text-primary-300">{link.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-black uppercase tracking-widest text-white">Support</h4>
            <ul className="space-y-3 text-sm font-semibold">
              {supportLinks.map((link) => (
                <li key={link.label}><Link to={link.to} className="hover:text-primary-300">{link.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-black uppercase tracking-widest text-white">Programs</h4>
            <ul className="space-y-3 text-sm font-semibold">
              {programLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="text-slate-400 transition-colors hover:text-primary-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-black uppercase tracking-widest text-white">Studio Hours</h4>
            <p className="text-sm font-semibold leading-relaxed text-slate-400">Monday to Saturday<br />6:00 AM - 10:00 PM</p>
            <p className="mt-4 text-xs font-black uppercase tracking-widest text-secondary-300 drop-shadow-[0_0_10px_rgba(139,92,246,0.45)]">Open for elite coaching</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-sm font-semibold md:flex-row">
          <p>&copy; {year} GYMVERSE. All rights reserved.</p>
          <p className="text-slate-500">Built for serious training, coaching, and results.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
