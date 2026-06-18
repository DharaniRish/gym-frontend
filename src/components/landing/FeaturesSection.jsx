import React from 'react';
import { FaChartLine, FaClipboardList, FaHeartbeat, FaUserFriends } from 'react-icons/fa';
import showcaseTrainerCoach from '../../assets/showcase-trainer-coach.png';

const features = [
    {
        title: 'Smart Trainer Support',
        desc: 'Clear guidance that helps you get the most out of every single move.',
        icon: FaChartLine,
        iconStyle: 'bg-primary-500/15 text-primary-200 ring-primary-400/30'
    },
    {
        title: 'Personalized Plans',
        desc: 'Workouts that change and grow as you get stronger and reach new goals.',
        icon: FaClipboardList,
        iconStyle: 'bg-blue-500/15 text-blue-200 ring-blue-400/25'
    },
    {
        title: 'Health Insights',
        desc: 'Detailed tracking of your progress, sleep patterns, and daily energy levels.',
        icon: FaHeartbeat,
        iconStyle: 'bg-rose-500/15 text-rose-200 ring-rose-400/25'
    },
    {
        title: 'Community Support',
        desc: 'Connect with professional coaches and a community that keeps you motivated.',
        icon: FaUserFriends,
        iconStyle: 'bg-emerald-500/15 text-emerald-200 ring-emerald-400/25'
    }
];

const FeaturesSection = () => {
    return (
        <section className="relative overflow-hidden bg-[#080808] py-20 font-sans sm:py-24 lg:py-28">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(139,92,246,0.18),_transparent_32rem),radial-gradient(circle_at_bottom_left,_rgba(99,102,241,0.10),_transparent_28rem)]" />
            <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                <div className="mb-12 grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
                    <div className="max-w-3xl animate-fade-in text-center md:text-left">
                        <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-lg border border-primary-500/30 bg-white/10 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-primary-200 sm:text-xs md:mx-0">
                            Services
                        </div>
                        <h2 className="mb-8 text-white">Built to Help You <br /> <span className="font-black text-primary-400">Reach Your Best.</span></h2>
                        <p className="text-base sm:text-xl text-slate-400 leading-relaxed font-medium">
                            We focus on the results that matter most to your health, with structured training, nutrition support, and progress cues to keep you on track.
                        </p>
                    </div>

                    <div className="relative mx-auto w-full max-w-2xl">
                        <div className="overflow-hidden rounded-[1.75rem] border border-primary-500/25 bg-[#181818] shadow-2xl shadow-black/50">
                            <img
                                src={showcaseTrainerCoach}
                                alt="Trainer reviewing fitness progress with a client"
                                className="h-[22rem] w-full object-cover object-center sm:h-[26rem] lg:h-[28rem]"
                            />
                        </div>
                        <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/25 bg-slate-950/80 p-4 text-white shadow-2xl backdrop-blur-xl sm:left-auto sm:w-72">
                            <p className="text-[10px] font-black uppercase tracking-[0.22em] text-primary-200">Weekly Plan</p>
                            <div className="mt-3 flex items-end justify-between gap-4">
                                <div>
                                    <p className="text-2xl font-black leading-none text-white">86%</p>
                                    <p className="mt-2 text-xs font-semibold leading-relaxed text-slate-200">Workout completion</p>
                                </div>
                                <div className="flex h-14 items-end gap-1.5">
                                    {[48, 64, 58, 76, 88].map((height, index) => (
                                        <span
                                            key={index}
                                            className="w-3 rounded-t bg-primary-300"
                                            style={{ height: `${height}%` }}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="group flex min-h-[15rem] flex-col items-start justify-start rounded-[1.5rem] border border-white/10 bg-white/5 px-7 py-8 shadow-glass backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-primary-500/50 hover:shadow-2xl sm:px-8 sm:py-9"
                        >
                            <div className={`mb-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 ring-1 shadow-glow transition-transform duration-300 group-hover:scale-110 ${feature.iconStyle}`}>
                                <feature.icon size={27} />
                            </div>
                            <h4 className="mb-4 text-base font-semibold leading-snug text-white transition-colors group-hover:text-primary-300">
                                {feature.title}
                            </h4>
                            <p className="max-w-[15rem] text-sm font-normal leading-7 text-slate-400">
                                {feature.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturesSection;
