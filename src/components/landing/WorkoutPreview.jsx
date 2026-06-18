import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import VideoModal from './VideoModal';
import { FiClock, FiArrowRight, FiPlayCircle } from 'react-icons/fi';

const workouts = [
    {
        id: "hiit-intensity",
        title: "Full Body Starter",
        level: "Advanced",
        time: "20 min",
        videoId: "ml6cT4AZdqI",
        tag: "High Intensity"
    },
    {
        id: "yoga-flow",
        title: "Squat Technique",
        level: "Beginner",
        time: "30 min",
        videoId: "YaXPRqUwItQ",
        tag: "Leg Training"
    },
    {
        id: "strength-master",
        title: "Push Up Mastery",
        level: "Intermediate",
        time: "45 min",
        videoId: "IODxDxX7oi4",
        tag: "Strength"
    }
];

const WorkoutPreview = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [selectedVideo, setSelectedVideo] = useState(null);

    const handleViewAll = () => {
        navigate(user ? '/exercises' : '/login');
    };

    return (
        <section className="py-24 bg-[#080808] border-y border-primary-500/20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 sm:mb-16 gap-8 px-4 sm:px-0">
                    <div className="max-w-2xl">
                        <h2 className="mb-4 font-black">Training Videos.</h2>
                        <p className="text-slate-500 dark:text-slate-400">
                            Watch practical gym training sessions for strength, conditioning, and beginner-friendly technique.
                        </p>
                    </div>
                    <button
                        onClick={handleViewAll}
                        className="group text-[10px] sm:text-xs font-black text-slate-900 dark:text-white flex items-center gap-3 transition-all uppercase tracking-[0.2em] border-b-2 border-slate-900 dark:border-white pb-1 hover:gap-5"
                    >
                        View Exercise Library <FiArrowRight />
                    </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
                    {workouts.map((workout, index) => (
                        <div
                            key={index}
                            className="group relative bg-white/5 rounded-3xl overflow-hidden border border-white/10 shadow-premium transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 hover:border-primary-500/50"
                        >
                            <div className="aspect-[16/10] overflow-hidden relative bg-primary-950">
                                <iframe
                                    className="h-full w-full"
                                    src={`https://www.youtube-nocookie.com/embed/${workout.videoId}?modestbranding=1&rel=0`}
                                    title={workout.title}
                                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                />
                                <div className="absolute bottom-5 left-5">
                                    <span className="badge bg-white/10 backdrop-blur-md border-white/20 text-white">
                                        <FiClock className="mr-1.5" /> {workout.time}
                                    </span>
                                </div>
                            </div>

                            <div className="p-8">
                                <div className="flex justify-between items-start mb-6">
                                    <div>
                                        <p className="text-xs font-black text-primary-300 uppercase tracking-widest mb-2">{workout.tag}</p>
                                        <h3 className="text-xl font-black text-slate-900 dark:text-white leading-tight">{workout.title}</h3>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between pt-6 border-t border-slate-100 dark:border-slate-800/50">
                                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none">{workout.level}</span>
                                    <button
                                        onClick={() => setSelectedVideo(workout)}
                                        className="text-xs font-black text-slate-900 dark:text-white hover:text-indigo-600 transition-colors flex items-center gap-2"
                                    >
                                        Open Video <FiPlayCircle />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <VideoModal
                isOpen={!!selectedVideo}
                onClose={() => setSelectedVideo(null)}
                videoId={selectedVideo?.videoId}
                title={selectedVideo?.title}
            />
        </section>
    );
};

export default WorkoutPreview;
