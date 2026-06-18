import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { toast } from 'react-hot-toast';
import Loading from '../common/Loading';
import { FiArrowRight, FiCheck, FiCreditCard, FiPackage, FiShield, FiStar, FiZap } from 'react-icons/fi';
import { FaChartLine, FaDumbbell, FaShieldAlt } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import CheckoutModal from './CheckoutModal';
import plansHero from '../../assets/plans-membership-hero.png';

const MemberPlans = () => {
    const { user, updateUser } = useAuth();
    const [plans, setPlans] = useState([]);
    const [loading, setLoading] = useState(true);
    const [processing, setProcessing] = useState(null);
    const [selectedPlan, setSelectedPlan] = useState(null);
    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

    useEffect(() => {
        fetchPlans();
    }, []);

    const fetchPlans = async () => {
        try {
            const res = await api.get('/trainer/plans/all');
            setPlans(res.data);
        } catch (error) {
            toast.error('Failed to load plans');
        } finally {
            setLoading(false);
        }
    };

    const handleSubscribeClick = (plan) => {
        setSelectedPlan(plan);
        setIsCheckoutOpen(true);
    };

    const handlePaymentSuccess = (updatedUser) => {
        if (updatedUser) {
            updateUser(updatedUser);
        }
    };

    const handleCancel = async () => {
        if (!window.confirm('Are you sure you want to cancel your plan?')) return;
        setProcessing('cancel');
        try {
            const res = await api.post('/users/cancel-plan');
            toast.success(res.data.message);
            if (res.data.user) {
                updateUser(res.data.user);
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Cancellation failed');
        } finally {
            setProcessing(null);
        }
    };

    if (loading) return <Loading size="lg" />;

    const formatDuration = (duration) => `${duration} ${duration === 1 ? 'month' : 'months'}`;
    const currentPlanId = user?.membership?.planId?._id || user?.membership?.planId;

    const planBenefits = [
        { label: 'Workout Plan', text: 'Structured training days with clear goals.', icon: FaDumbbell },
        { label: 'Diet Support', text: 'Simple nutrition guidance for consistency.', icon: FiZap },
        { label: 'Progress Review', text: 'Reports that show what is improving.', icon: FaChartLine },
        { label: 'Secure Access', text: 'Membership starts after checkout.', icon: FaShieldAlt },
    ];

    const steps = [
        'Choose the plan that fits your goal.',
        'Complete secure checkout in one step.',
        'Start workouts, diet tracking, and progress reviews.',
    ];

    return (
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14 animate-fade-in">
            <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#101010] shadow-luxury">
                <img
                    src={plansHero}
                    alt="Premium gym membership consultation"
                    className="absolute inset-0 h-full w-full object-cover object-[62%_center] opacity-45"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/88 to-black/35" />
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/90 to-transparent" />

                <div className="relative grid min-h-[430px] items-center gap-10 px-6 py-10 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:px-12">
                    <div className="max-w-2xl">
                        <div className="inline-flex items-center gap-2 rounded-full border border-primary-400/40 bg-white/10 px-4 py-2 text-[11px] font-black uppercase tracking-[0.22em] text-primary-200 backdrop-blur">
                            <FiStar className="h-4 w-4" />
                            Membership Plans
                        </div>
                        <h1 className="mt-6 text-4xl font-black uppercase leading-none tracking-tight text-white sm:text-5xl lg:text-6xl">
                            Simple plans for serious fitness results.
                        </h1>
                        <p className="mt-5 max-w-xl text-base font-semibold leading-relaxed text-slate-300 sm:text-lg">
                            Pick a membership, unlock trainer-created workouts, follow diet guidance, and track progress from one clear dashboard.
                        </p>

                        <div className="mt-7 grid gap-3 sm:grid-cols-3">
                            {steps.map((step, index) => (
                                <div key={step} className="rounded-2xl border border-white/10 bg-white/[0.07] p-4 backdrop-blur">
                                    <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-full bg-primary-500 text-sm font-black text-white">
                                        {index + 1}
                                    </div>
                                    <p className="text-xs font-black uppercase leading-relaxed tracking-[0.08em] text-white/85">{step}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="rounded-[1.5rem] border border-white/10 bg-black/55 p-5 backdrop-blur-xl">
                        <p className="text-xs font-black uppercase tracking-[0.22em] text-primary-200">Included with paid access</p>
                        <div className="mt-5 grid gap-3 sm:grid-cols-2">
                            {planBenefits.map((benefit) => (
                                <div key={benefit.label} className="min-h-[132px] rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                                    <benefit.icon className="mb-4 h-5 w-5 text-primary-300" />
                                    <h3 className="text-sm font-black uppercase tracking-wide text-white">{benefit.label}</h3>
                                    <p className="mt-2 text-sm font-semibold leading-relaxed text-slate-400">{benefit.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <div className="mt-14 mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                <div>
                    <p className="text-xs font-black uppercase tracking-[0.24em] text-primary-300">Choose membership</p>
                    <h2 className="mt-3 text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">
                        Compare plans clearly
                    </h2>
                </div>
                <p className="max-w-xl text-sm font-semibold leading-relaxed text-slate-400">
                    Every plan shows the price, duration, features, and next action clearly so clients can decide without confusion.
                </p>
            </div>

            {plans.length === 0 ? (
                <div className="rounded-[2rem] border border-dashed border-white/15 bg-[#101010] py-20 text-center">
                    <FiPackage className="mx-auto mb-4 h-16 w-16 text-slate-600" />
                    <h3 className="mb-2 text-xl font-black text-white">No plans available</h3>
                    <p className="text-slate-400">Check back soon for new membership options.</p>
                </div>
            ) : (
                <div className={`grid grid-cols-1 gap-6 ${plans.length === 1 ? 'lg:grid-cols-[0.82fr_1.18fr]' : 'md:grid-cols-2 lg:grid-cols-3'}`}>
                    {plans.map((plan, index) => {
                        const isCurrent = currentPlanId === plan._id;
                        const isPopular = plans.length > 1 && index === Math.min(1, plans.length - 1);
                        const durationLabel = formatDuration(plan.duration);

                        return (
                            <div
                                key={plan._id}
                                className={`relative flex min-h-[560px] flex-col rounded-[2rem] border p-7 transition-all duration-300 hover:-translate-y-1 ${isCurrent
                                    ? 'border-primary-400 bg-primary-500 text-white shadow-glow'
                                    : isPopular
                                        ? 'border-primary-400 bg-[#151515] shadow-luxury ring-1 ring-primary-400/40'
                                        : 'border-white/10 bg-[#111111] shadow-premium hover:border-primary-400/50'
                                    }`}
                            >
                                {(isPopular || isCurrent) && (
                                    <div className="absolute right-6 top-6">
                                        <span className={`rounded-full px-4 py-2 text-[10px] font-black uppercase tracking-[0.18em] ${isCurrent ? 'bg-white text-primary-700' : 'bg-primary-500 text-white shadow-glow'}`}>
                                            {isCurrent ? 'Current Plan' : 'Best Value'}
                                        </span>
                                    </div>
                                )}

                                <div className="mb-7 pr-28">
                                    <h3 className="text-2xl font-black text-white">{plan.name}</h3>
                                    <p className={`mt-2 text-sm font-semibold ${isCurrent ? 'text-white/80' : 'text-slate-400'}`}>
                                        Complete access for {durationLabel}
                                    </p>
                                </div>

                                <div className={`mb-7 rounded-3xl border p-5 ${isCurrent ? 'border-white/20 bg-white/10' : 'border-white/10 bg-black/25'}`}>
                                    <div className="flex items-end gap-2">
                                        <span className="text-5xl font-black tracking-tight text-white">${plan.price}</span>
                                        <span className={`pb-2 text-sm font-bold ${isCurrent ? 'text-white/70' : 'text-slate-400'}`}>
                                            / {durationLabel}
                                        </span>
                                    </div>
                                    <p className={`mt-3 text-xs font-black uppercase tracking-[0.16em] ${isCurrent ? 'text-white/70' : 'text-primary-300'}`}>
                                        One-time membership payment
                                    </p>
                                </div>

                                <div className="mb-4 flex items-center gap-2">
                                    <FiCheck className={`h-5 w-5 ${isCurrent ? 'text-white' : 'text-primary-300'}`} />
                                    <p className="text-xs font-black uppercase tracking-[0.18em] text-white">What client gets</p>
                                </div>

                                <ul className="mb-8 flex-1 space-y-4">
                                    {plan.features.map((feature, idx) => (
                                        <li key={idx} className="flex items-start gap-3">
                                            <span className={`mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full ${isCurrent ? 'bg-white/15' : 'bg-primary-500/15'}`}>
                                                <FiCheck className={`h-4 w-4 ${isCurrent ? 'text-white' : 'text-primary-300'}`} />
                                            </span>
                                            <span className={`text-sm font-semibold leading-relaxed ${isCurrent ? 'text-white/85' : 'text-slate-300'}`}>
                                                {feature}
                                            </span>
                                        </li>
                                    ))}
                                </ul>

                                <button
                                    onClick={() => isCurrent ? handleCancel() : handleSubscribeClick(plan)}
                                    disabled={processing === plan._id || processing === 'cancel'}
                                    className={`group flex w-full items-center justify-center gap-2 rounded-2xl py-4 text-sm font-black uppercase tracking-[0.08em] transition-all ${isCurrent
                                        ? 'bg-white text-primary-700 hover:bg-slate-100'
                                        : isPopular
                                            ? 'bg-primary-500 text-white shadow-glow hover:bg-primary-400'
                                            : 'bg-white text-slate-950 hover:bg-primary-500 hover:text-white'
                                        } disabled:opacity-50 disabled:cursor-not-allowed`}
                                >
                                    {processing === plan._id ? (
                                        'Processing...'
                                    ) : processing === 'cancel' && isCurrent ? (
                                        'Cancelling...'
                                    ) : isCurrent ? (
                                        'Cancel Current Plan'
                                    ) : (
                                        'Get Started'
                                    )}
                                    {!isCurrent && <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />}
                                </button>
                            </div>
                        );
                    })}

                    {plans.length === 1 && (
                        <div className="relative min-h-[560px] overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950 text-white shadow-luxury">
                            <img
                                src={plansHero}
                                alt="Athlete reviewing premium gym membership plan"
                                className="absolute inset-0 h-full w-full object-cover object-[58%_center] opacity-55"
                            />
                            <div className="absolute inset-0 bg-gradient-to-br from-black via-black/82 to-primary-950/45" />
                            <div className="relative flex h-full min-h-[560px] flex-col justify-between p-7 sm:p-10">
                                <div>
                                    <div className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-black uppercase tracking-[0.24em] text-white/80 backdrop-blur">
                                        Client-ready membership
                                    </div>
                                    <h3 className="mt-7 max-w-xl text-3xl font-black uppercase leading-none tracking-tight sm:text-5xl">
                                        One clear plan for workouts, meals, and progress.
                                    </h3>
                                    <p className="mt-5 max-w-xl text-sm font-semibold leading-relaxed text-white/75 sm:text-base">
                                        This membership page tells clients exactly what they get, how long access lasts, and what happens after payment.
                                    </p>
                                </div>

                                <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
                                    {[
                                        { label: 'Guided Workouts', icon: FaDumbbell },
                                        { label: 'Progress Reports', icon: FaChartLine },
                                        { label: 'Secure Access', icon: FaShieldAlt },
                                    ].map((item) => (
                                        <div key={item.label} className="min-h-[104px] rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xl">
                                            <item.icon className="mb-3 text-primary-200" size={20} />
                                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/90">{item.label}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {selectedPlan && (
                <CheckoutModal
                    isOpen={isCheckoutOpen}
                    onClose={() => setIsCheckoutOpen(false)}
                    plan={selectedPlan}
                    onSuccess={handlePaymentSuccess}
                />
            )}

            <div className="mt-14 grid grid-cols-1 gap-4 border-t border-white/10 pt-8 md:grid-cols-3">
                {[
                    { title: 'Secure Payment', text: 'Checkout uses the existing protected payment flow.', icon: FiShield },
                    { title: 'Instant Activation', text: 'Membership access updates after payment success.', icon: FiZap },
                    { title: 'Clear Plan Details', text: 'Clients see price, duration, and features before paying.', icon: FiCreditCard },
                ].map((item) => (
                    <div key={item.title} className="rounded-2xl border border-white/10 bg-[#111111] p-5">
                        <item.icon className="mb-4 h-6 w-6 text-primary-300" />
                        <h4 className="mb-2 text-base font-black text-white">{item.title}</h4>
                        <p className="text-sm font-semibold leading-relaxed text-slate-400">{item.text}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MemberPlans;
