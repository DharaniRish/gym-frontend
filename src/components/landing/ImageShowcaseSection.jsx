import React from 'react';
import { Link } from 'react-router-dom';
import gymImage from '../../assets/showcase-gym-floor.png';
import trainerSupportImage from '../../assets/trainer-login-hero.png';

const showcaseItems = [
  {
    eyebrow: 'Smart Gym Floor',
    title: 'Train in a space built around progress.',
    text: 'Modern tracking, guided workouts, and clear feedback help every member understand what to do next.',
    image: gymImage,
    imageAlt: 'Modern gym community training with fitness analytics',
    align: 'imageRight',
    stats: ['Live progress', 'Coach insights', 'Plan tracking'],
  },
  {
    eyebrow: 'Trainer Support',
    title: 'Coaching that feels personal from day one.',
    text: 'Trainers can review performance, manage plans, and support members with cleaner tools and better context.',
    image: trainerSupportImage,
    imageAlt: 'Personal trainer reviewing workout progress with a client',
    align: 'imageLeft',
    stats: ['1:1 coaching', 'Member history', 'Goal reviews'],
  },
];

const ImageShowcaseSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#080808] py-24 text-white sm:py-28 lg:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(139,92,246,0.18),_transparent_34rem),radial-gradient(circle_at_bottom_right,_rgba(99,102,241,0.10),_transparent_30rem)]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto mb-16 max-w-3xl text-center sm:mb-20">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary-500/30 bg-white/10 px-4 py-2 text-[10px] font-black uppercase tracking-[0.22em] text-primary-200 backdrop-blur">
            Premium Fitness Experience
          </div>
          <h2 className="text-3xl font-black text-white sm:text-4xl lg:text-5xl">
            Trainers and members, built premium.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm font-semibold leading-relaxed text-slate-600 dark:text-slate-200 sm:text-base">
            A cleaner home experience with dedicated spaces for gym activity, progress tracking, and trainer-led support.
          </p>
        </div>

        <div className="space-y-10 lg:space-y-14">
          {showcaseItems.map((item) => (
            <div
              key={item.title}
              className="group grid items-center gap-8 rounded-[2rem] border border-white/10 bg-white/5 p-4 shadow-glass backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-primary-500/50 sm:p-6 lg:grid-cols-2 lg:gap-12 lg:p-8"
            >
              <div className={`${item.align === 'imageLeft' ? 'lg:order-1' : 'lg:order-2'} overflow-hidden rounded-[1.5rem] border border-primary-500/25 bg-primary-950 shadow-2xl`}>
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className={`h-full min-h-[18rem] w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:min-h-[24rem] lg:min-h-[30rem] ${
                    item.align === 'imageLeft' ? 'object-[38%_center]' : 'object-center'
                  }`}
                />
              </div>

              <div className={`${item.align === 'imageLeft' ? 'lg:order-2' : 'lg:order-1'} px-2 py-4 sm:px-4 lg:px-6`}>
                <p className="mb-4 text-[10px] font-black uppercase tracking-[0.24em] text-primary-300">{item.eyebrow}</p>
                <h3 className="max-w-xl text-3xl font-black leading-tight text-white sm:text-4xl">
                  {item.title}
                </h3>
                <p className="mt-5 max-w-xl text-sm font-semibold leading-relaxed text-slate-300 sm:text-base">
                  {item.text}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  {item.stats.map((stat) => (
                    <span key={stat} className="rounded-full border border-primary-500/30 bg-primary-500/10 px-4 py-2 text-[10px] font-black uppercase tracking-widest text-primary-100">
                      {stat}
                    </span>
                  ))}
                </div>
                <Link
                  to="/register"
                  className="mt-9 inline-flex items-center gap-3 rounded-2xl bg-primary-600 px-5 py-3 text-xs font-black uppercase tracking-[0.16em] text-white shadow-xl shadow-primary-500/20 transition-all hover:-translate-y-0.5 hover:bg-primary-500"
                >
                  Get Started
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImageShowcaseSection;
