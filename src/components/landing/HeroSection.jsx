import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import heroImage from '../../assets/trainer-register-hero.png';

const HeroSection = () => {
    return (
        <section className="relative min-h-[calc(100vh-4.5rem)] overflow-hidden bg-[#080808] text-white">
            <img
                src={heroImage}
                alt="Professional trainer coaching a gym member"
                className="absolute inset-0 h-full w-full object-cover object-[64%_center]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/82 to-[#080808]/18" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/30 via-transparent to-[#080808]/72" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_45%,rgba(139,92,246,0.22),transparent_28rem)]" />

            <div className="relative z-10 mx-auto flex min-h-[calc(100vh-4.5rem)] max-w-7xl items-center px-5 py-20 sm:px-8 lg:px-10">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                    className="max-w-2xl"
                >
                    <div className="mb-7 inline-flex items-center rounded-full border border-white/15 bg-black/35 px-6 py-3 backdrop-blur-xl">
                        <span className="text-xs font-black uppercase tracking-[0.3em] text-primary-100">Elite Gym Coaching</span>
                    </div>

                    <h1 className="max-w-2xl text-4xl font-black leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
                        Transform Your Body,
                        <span className="block text-primary-300">Elevate Your Life</span>
                    </h1>

                    <p className="mt-7 max-w-xl text-base font-semibold leading-relaxed text-slate-200 sm:text-xl">
                        Train with expert coaches, modern equipment, and personalized fitness programs designed for real results.
                    </p>

                    <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                        <Link to="/register" className="btn-primary min-h-[3.75rem] rounded-full px-8 text-sm sm:min-w-52">
                            Start Training <FiArrowRight />
                        </Link>
                        <Link to="/trainers" className="btn-secondary min-h-[3.75rem] rounded-full border-white/25 px-8 text-sm sm:min-w-52">
                            View Trainers
                        </Link>
                    </div>
                </motion.div>
            </div>

            <div className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 items-center gap-3">
                <span className="h-3 w-3 rounded-full bg-white" />
                <span className="h-3 w-3 rounded-full bg-white/35" />
                <span className="h-3 w-3 rounded-full bg-white/35" />
            </div>
        </section>
    );
};

export default HeroSection;
