import HeroSection from '../components/landing/HeroSection';
import FeaturesSection from '../components/landing/FeaturesSection';
import ImageShowcaseSection from '../components/landing/ImageShowcaseSection';
import BMICalculator from '../components/landing/BMICalculator';
import WorkoutPreview from '../components/landing/WorkoutPreview';
import MembershipSection from '../components/landing/MembershipSection';
import Chatbot from '../components/chatbot/Chatbot';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiMail, FiStar } from 'react-icons/fi';

const Landing = () => {
  const testimonials = [
    { name: 'Rahul M.', text: 'The trainer plan and dashboard made the gym feel premium from day one.' },
    { name: 'Ananya S.', text: 'Clean workouts, easy diet tracking, and progress cards that actually motivate me.' },
    { name: 'Coach Vikram', text: 'I can manage clients, plans, and media without messy follow-ups.' },
  ];

  return (
    <div className="min-h-screen bg-[#080808]">
      <HeroSection />
      <FeaturesSection />
      <ImageShowcaseSection />
      <WorkoutPreview />
      <MembershipSection />
      <section className="bg-[#080808] px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-3 text-[11px] font-black uppercase tracking-[0.28em] text-primary-300">Client Results</p>
              <h2 className="max-w-3xl text-3xl font-black text-white sm:text-5xl">Testimonials from members and trainers.</h2>
            </div>
            <Link to="/contact" className="btn-secondary rounded-full px-6 py-3">
              Contact Us <FiMail />
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {testimonials.map((item) => (
              <div key={item.name} className="flex h-full flex-col rounded-[1.5rem] border border-white/10 bg-white/5 p-7 shadow-glass backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-primary-500/50">
                <div className="mb-5 flex gap-1 text-primary-400">
                  {[0, 1, 2, 3, 4].map((star) => <FiStar key={star} />)}
                </div>
                <p className="flex-1 text-base font-semibold leading-relaxed text-slate-200">{item.text}</p>
                <p className="mt-6 text-xs font-black uppercase tracking-widest text-white">{item.name}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 overflow-hidden rounded-[2rem] border border-primary-500/25 bg-gradient-to-r from-primary-950/80 via-[#181818] to-[#111111] p-8 shadow-luxury sm:p-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-[11px] font-black uppercase tracking-[0.28em] text-secondary-300 drop-shadow-[0_0_10px_rgba(139,92,246,0.45)]">Ready for a premium gym experience?</p>
                <h3 className="mt-3 text-2xl font-black text-white sm:text-4xl">Book coaching, manage plans, and impress clients.</h3>
              </div>
              <Link to="/register" className="btn-primary rounded-full px-7 py-4">
                Start Training <FiArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <BMICalculator />
      <Chatbot />
    </div>
  );
};

export default Landing;






