import React from 'react';
import { FiCheck, FiZap, FiStar, FiActivity, FiAward } from 'react-icons/fi';
import plansHero from '../../assets/plans-membership-hero.png';

const tiers = [
  {
    name: 'Starter',
    price: '19',
    desc: 'Simple tools for building your first consistent routine.',
    features: ['Workout Library Access', 'Weekly Progress Summary', 'Basic Community Access'],
    btnText: 'Start Basic',
    highlight: false,
    icon: FiActivity,
  },
  {
    name: 'Standard',
    price: '29',
    desc: 'Essential tracking for committed individuals.',
    features: ['Personalized Workout Plans', 'Basic Diet Tracking', 'Trainer Coach Support', 'Community Access'],
    btnText: 'Join Standard',
    highlight: false,
    icon: FiZap,
  },
  {
    name: 'Pro',
    price: '89',
    desc: 'Everything you need for serious training.',
    features: ['Personal Training Sync', 'Meal-by-Meal Tracking', 'Guided Voice Coaching', 'Priority Support'],
    btnText: 'Switch to Pro',
    highlight: true,
    icon: FiStar,
  },
  {
    name: 'Elite',
    price: '149',
    desc: 'Premium coaching support for high-performance goals.',
    features: ['Dedicated Trainer Reviews', 'Advanced Body Metrics', 'Custom Nutrition Strategy', 'Early Feature Access'],
    btnText: 'Go Elite',
    highlight: false,
    icon: FiAward,
  },
];

const MembershipSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#080808] py-24 sm:py-28 lg:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(139,92,246,0.18),_transparent_34rem),radial-gradient(circle_at_bottom_right,_rgba(99,102,241,0.10),_transparent_30rem)]" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-white/10" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
          <div className="mb-5 inline-flex rounded-full border border-primary-200 bg-primary-50 px-4 py-2 text-[10px] font-black uppercase tracking-[0.22em] text-primary-600 dark:border-primary-500/20 dark:bg-primary-500/10 dark:text-primary-200">
            Flexible Memberships
          </div>
          <h2 className="mb-4 text-white">Choose Your Plan.</h2>
          <p className="mx-auto max-w-2xl text-slate-400">
            Pick the version of GymVerse that fits your goals. No hidden fees, just great results.
          </p>
        </div>

        <div className="mb-10 overflow-hidden rounded-[2rem] border border-primary-500/25 bg-[#181818] shadow-luxury sm:mb-14">
          <div className="grid items-stretch lg:grid-cols-[1.05fr_0.95fr]">
            <div className="relative min-h-[18rem] overflow-hidden sm:min-h-[24rem] lg:min-h-[28rem]">
              <img
                src={plansHero}
                alt="Gym membership desk with digital plan options"
                className="h-full w-full object-cover object-[45%_center] transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/10 via-transparent to-[#080808]/80 lg:bg-gradient-to-r" />
            </div>

            <div className="flex flex-col justify-center bg-[#111111]/95 p-7 text-white backdrop-blur sm:p-10 lg:p-12">
              <p className="mb-4 text-[10px] font-black uppercase tracking-[0.24em] text-primary-300">Membership designed for momentum</p>
              <h3 className="text-3xl font-black leading-tight text-white sm:text-4xl">
                Upgrade when your training needs grow.
              </h3>
              <p className="mt-5 text-sm font-semibold leading-relaxed text-slate-300 sm:text-base">
                Start simple, add coaching when you need it, and keep every workout, meal, and progress signal connected.
              </p>
              <div className="mt-8 grid grid-cols-3 gap-3">
                {['No hidden fees', 'Secure checkout', 'Cancel anytime'].map((item) => (
                  <div key={item} className="rounded-2xl border border-primary-500/30 bg-primary-500/10 p-3 text-center text-[10px] font-black uppercase tracking-widest text-primary-100">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`group relative flex h-full flex-col rounded-[1.5rem] border p-7 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl sm:p-8 ${
                tier.highlight
                  ? 'border-primary-500/60 bg-gradient-to-br from-primary-950 via-[#181818] to-[#111111] text-white shadow-2xl shadow-primary-500/15'
                  : 'border-white/10 bg-white/5 text-white shadow-glass backdrop-blur-xl'
              }`}
            >
              {tier.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-indigo-500 px-4 py-1 text-xs font-bold uppercase tracking-widest text-white">
                  Recommended
                </div>
              )}

              <div className="mb-8 flex items-center gap-4">
                <div className={`rounded-2xl p-3 transition-transform duration-300 group-hover:scale-110 ${tier.highlight ? 'bg-primary-500/20 text-primary-200' : 'bg-white/10 text-primary-300'}`}>
                  <tier.icon size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-black">{tier.name}</h3>
                  <p className="text-xs text-slate-400">Monthly Billing</p>
                </div>
              </div>

              <div className="mb-8">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black">${tier.price}</span>
                  <span className="text-lg font-bold text-slate-400">/mo</span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {tier.desc}
                </p>
              </div>

              <div className="mb-10 flex-1 space-y-4">
                {tier.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <div className="mt-1 rounded-full bg-primary-500/20 p-0.5 text-primary-300">
                      <FiCheck size={14} />
                    </div>
                    <span className="text-sm font-medium text-slate-300">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <button className={`w-full rounded-2xl py-4 font-black transition-all ${
                tier.highlight
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/20 hover:bg-primary-500'
                  : 'bg-primary-600 text-white hover:bg-primary-500'
              }`}>
                {tier.btnText}
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default MembershipSection;
