import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import api, { BASE_URL } from '../utils/api';
import Loading from '../components/common/Loading';
import { Link } from 'react-router-dom';
import { FiPlay, FiActivity } from 'react-icons/fi';
import { FaBookOpen, FaDumbbell, FaLayerGroup, FaSignal, FaUserGraduate, FaWalking } from 'react-icons/fa';
import SafeImage from '../components/common/SafeImage';
import TrainingVideos from '../components/workout/TrainingVideos';

const filterOptions = [
    { id: 'All', label: 'All', detail: 'Browse every available exercise and video guide.', type: 'Library', icon: FaBookOpen },
    { id: 'Chest', label: 'Chest', detail: 'Pressing movements for chest, shoulders, and upper-body strength.', type: 'Muscle Group', icon: FaDumbbell },
    { id: 'Legs', label: 'Legs', detail: 'Squats, lower-body strength, glutes, quads, and conditioning.', type: 'Muscle Group', icon: FaWalking },
    { id: 'Back', label: 'Back', detail: 'Pulling exercises for posture, lats, traps, and back strength.', type: 'Muscle Group', icon: FaLayerGroup },
    { id: 'Arms', label: 'Arms', detail: 'Biceps, triceps, and arm isolation training.', type: 'Muscle Group', icon: FaDumbbell },
    { id: 'Core', label: 'Core', detail: 'Abs, plank control, stability, and stronger posture.', type: 'Muscle Group', icon: FaLayerGroup },
    { id: 'Beginner', label: 'Beginner', detail: 'Simple movements with easy form cues for new members.', type: 'Difficulty', icon: FaUserGraduate },
    { id: 'Advanced', label: 'Advanced', detail: 'Higher effort sessions for experienced members.', type: 'Difficulty', icon: FaSignal },
];

const sampleExercises = [
    {
        _id: 'sample-push-up',
        name: 'Push Up',
        muscleGroup: 'Chest',
        difficulty: 'Beginner',
        description: 'A bodyweight chest exercise for strength, control, and upper-body stability.',
        videoUrl: 'https://www.youtube.com/watch?v=IODxDxX7oi4',
        isSample: true,
    },
    {
        _id: 'sample-squat',
        name: 'Bodyweight Squat',
        muscleGroup: 'Legs',
        difficulty: 'Beginner',
        description: 'A lower-body foundation movement for quads, glutes, and safe gym mechanics.',
        videoUrl: 'https://www.youtube.com/watch?v=YaXPRqUwItQ',
        isSample: true,
    },
    {
        _id: 'sample-curl',
        name: 'Dumbbell Curl',
        muscleGroup: 'Arms',
        difficulty: 'Beginner',
        description: 'A simple biceps exercise focused on control, posture, and full range of motion.',
        videoUrl: 'https://www.youtube.com/watch?v=ykJmrZ5v0Oo',
        isSample: true,
    },
    {
        _id: 'sample-plank',
        name: 'Plank Hold',
        muscleGroup: 'Core',
        difficulty: 'Beginner',
        description: 'A core stability drill that builds posture, bracing, and body alignment.',
        videoUrl: 'https://www.youtube.com/watch?v=pSHjTRCQxIw',
        isSample: true,
    },
    {
        _id: 'sample-row',
        name: 'Back Row',
        muscleGroup: 'Back',
        difficulty: 'Advanced',
        description: 'A pulling pattern for stronger lats, upper back, and shoulder control.',
        videoUrl: 'https://www.youtube.com/watch?v=roCP6wCXPqo',
        isSample: true,
    },
];

const ExerciseLibrary = () => {
    const [exercises, setExercises] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('All');

    useEffect(() => {
        const fetchExercises = async () => {
            try {
                const res = await api.get('/exercises');
                setExercises(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchExercises();
    }, []);

    const displayExercises = exercises.length > 0 ? exercises : sampleExercises;

    const filteredExercises = filter === 'All'
        ? displayExercises
        : displayExercises.filter(ex => ex.muscleGroup === filter || ex.difficulty === filter);

    const activeFilter = filterOptions.find(option => option.id === filter) || filterOptions[0];

    const getFilterCount = (filterId) => {
        if (filterId === 'All') return displayExercises.length;
        return displayExercises.filter(ex => ex.muscleGroup === filterId || ex.difficulty === filterId).length;
    };

    const getMediaUrl = (url) => {
        if (!url) return 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80';
        if (url.startsWith('/uploads/')) return `${BASE_URL}${url}`;
        const youtubeId = url.match(/(?:watch\?v=|youtu\.be\/|embed\/)([^&?/]+)/)?.[1];
        if (youtubeId) return `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`;
        return url;
    };

    if (loading) return <Loading size="lg" />;

    return (
        <div className="min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-28 sm:pt-12">
                <div className="text-center mb-12 sm:mb-16 animate-fade-in">
                    <h1 className="text-slate-900 dark:text-white mb-6 tracking-tighter uppercase">Exercise <span className="text-primary-500">Library.</span></h1>
                    <p className="text-base font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest max-w-2xl mx-auto leading-relaxed px-4">
                        Master your fitness through <span className="text-primary-600 dark:text-primary-400">easy-to-follow video guides</span> and trainer-style coaching.
                    </p>
                </div>

                <TrainingVideos />

                <div className="mb-10 sm:mb-14">
                    <div>
                        <div className="flex items-center justify-between gap-4 mb-4">
                            <div>
                                <h4 className="text-sm font-black uppercase tracking-widest text-slate-900 dark:text-white">Explore Menu</h4>
                                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1">Choose any training menu box below.</p>
                            </div>
                            <span className="hidden sm:inline-flex rounded-full bg-primary-50 px-4 py-2 text-[10px] font-black uppercase tracking-widest text-primary-600 dark:bg-primary-900/20 dark:text-primary-300">
                                {filterOptions.length} Menus
                            </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {filterOptions.map(option => {
                            const OptionIcon = option.icon;

                            return (
                                <button
                                    key={option.id}
                                    onClick={() => setFilter(option.id)}
                                    className={`group rounded-2xl border p-5 text-left transition-all hover:-translate-y-1 hover:shadow-premium ${filter === option.id
                                        ? 'border-primary-500 bg-primary-600 text-white shadow-glow'
                                        : 'border-slate-200 bg-white text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white'
                                        }`}
                                >
                                    <div className="flex items-center justify-between mb-5">
                                        <div className={`h-11 w-11 rounded-2xl flex items-center justify-center ${filter === option.id ? 'bg-white/15' : 'bg-primary-50 text-primary-600 dark:bg-primary-900/30 dark:text-primary-300'}`}>
                                            <OptionIcon size={19} />
                                        </div>
                                        <span className={`rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest ${filter === option.id ? 'bg-white/15 text-white' : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'}`}>
                                            {getFilterCount(option.id)} items
                                        </span>
                                    </div>
                                    <h4 className="text-base font-black uppercase tracking-tight">{option.label}</h4>
                                    <p className={`mt-2 text-xs font-semibold leading-relaxed ${filter === option.id ? 'text-white/75' : 'text-slate-500 dark:text-slate-400'}`}>
                                        {option.detail}
                                    </p>
                                </button>
                            );
                        })}
                        </div>
                    </div>

                    {exercises.length === 0 && (
                        <div className="mt-5 rounded-2xl border border-primary-200 bg-primary-50 p-4 text-sm font-bold text-primary-700 dark:border-primary-900/40 dark:bg-primary-900/10 dark:text-primary-200">
                            Showing sample gym exercises. Trainer/admin uploaded exercises will replace these automatically.
                        </div>
                    )}
                </div>

                {filteredExercises.length === 0 ? (
                    <div className="rounded-[2rem] border border-dashed border-slate-200 bg-white px-8 py-16 text-center dark:border-slate-700 dark:bg-slate-900">
                        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-50 text-primary-600 dark:bg-primary-900/20 dark:text-primary-300">
                            <FiActivity size={30} />
                        </div>
                        <h3 className="text-2xl font-black uppercase tracking-tight text-slate-900 dark:text-white">No Exercises Yet</h3>
                        <p className="mx-auto mt-3 max-w-xl text-sm font-semibold text-slate-500 dark:text-slate-400">
                            This menu category is ready, but no exercise has been added under {activeFilter.label} yet. Add media from trainer/admin dashboard or choose another category.
                        </p>
                    </div>
                ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredExercises.map(exercise => (
                        <motion.div
                            key={exercise._id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="group bg-white dark:bg-slate-900 rounded-[2.5rem] overflow-hidden border border-slate-200 dark:border-slate-700 hover:border-primary-500/50 transition-all hover:shadow-premium-hover hover:-translate-y-2"
                        >
                            <div className="relative aspect-video bg-slate-100 dark:bg-slate-800 overflow-hidden">
                                <SafeImage
                                    src={getMediaUrl(exercise.imageUrl || exercise.videoUrl)}
                                    alt={exercise.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-primary-950/20 group-hover:bg-primary-950/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                                    <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20">
                                        <FiPlay className="w-8 h-8 text-white ml-1.5" />
                                    </div>
                                </div>
                                <div className="absolute top-5 right-5">
                                    <span className={`text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-xl backdrop-blur-lg border border-white/20 ${exercise.difficulty === 'Beginner'
                                        ? 'bg-emerald-500/80 text-white'
                                        : 'bg-primary-500/80 text-white'
                                        }`}>
                                        {exercise.difficulty}
                                    </span>
                                </div>
                            </div>

                            <div className="p-8">
                                <div className="mb-6">
                                    <h2 className="text-xl font-black text-slate-900 dark:text-white mb-2 uppercase tracking-tight group-hover:text-primary-500 transition-colors">{exercise.name}</h2>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">{exercise.muscleGroup}</p>
                                </div>

                                <p className="text-xs font-bold text-slate-500 dark:text-slate-400 line-clamp-2 mb-8 uppercase tracking-wide opacity-80 leading-relaxed">
                                    {exercise.description}
                                </p>

                                {exercise.isSample ? (
                                    <a
                                        href={exercise.videoUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="block w-full py-4 text-center rounded-2xl text-xs font-black uppercase tracking-widest transition-all bg-slate-50 text-slate-900 hover:bg-primary-600 hover:text-white dark:bg-slate-800 dark:text-white dark:hover:bg-primary-600 shadow-sm hover:shadow-glow"
                                    >
                                        Watch Sample
                                    </a>
                                ) : (
                                    <Link
                                        to={`/exercises/${exercise._id}`}
                                        className="block w-full py-4 text-center rounded-2xl text-xs font-black uppercase tracking-widest transition-all bg-slate-50 text-slate-900 hover:bg-primary-600 hover:text-white dark:bg-slate-800 dark:text-white dark:hover:bg-primary-600 shadow-sm hover:shadow-glow"
                                    >
                                        Start Exercise
                                    </Link>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>
                )}
            </div>
        </div>
    );
};

export default ExerciseLibrary;
