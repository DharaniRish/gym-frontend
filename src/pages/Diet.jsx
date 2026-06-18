import { useState, useEffect } from 'react';
import api from '../utils/api';
import { toast } from 'react-hot-toast';
import DietPlanner from '../components/diet/DietPlanner';
import MealCard from '../components/diet/MealCard';
import Loading from '../components/common/Loading';
import { FiPlus, FiTrash2, FiCalendar } from 'react-icons/fi';
import { FaAppleAlt, FaCarrot, FaDrumstickBite, FaSeedling } from 'react-icons/fa';

const MEAL_TIMES = {
  breakfast: '7:00 AM - 8:30 AM',
  snack1: '10:30 AM - 11:00 AM',
  lunch: '1:00 PM - 2:00 PM',
  snack2: '4:30 PM - 5:00 PM',
  dinner: '7:30 PM - 9:00 PM',
};

const Diet = () => {
  const [diets, setDiets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showPlanner, setShowPlanner] = useState(false);

  useEffect(() => {
    loadDiets();
  }, []);

  const loadDiets = async () => {
    try {
      const response = await api.get('/diets');
      setDiets(response.data);
    } catch (error) {
      toast.error('Failed to load diets');
    } finally {
      setLoading(false);
    }
  };

  const handleDietGenerated = () => {
    loadDiets();
    setShowPlanner(false);
  };

  const handleDeleteDiet = async (dietId) => {
    if (window.confirm('Are you sure you want to delete this diet plan?')) {
      try {
        await api.delete(`/diets/${dietId}`);
        toast.success('Diet plan deleted');
        loadDiets();
      } catch (error) {
        toast.error('Failed to delete diet plan');
      }
    }
  };

  const handleToggleItem = async (dietId, dayId, mealType, itemIndex) => {
    try {
      setDiets(prevDiets => prevDiets.map(diet => {
        if (diet._id === dietId) {
          return {
            ...diet,
            dailyMeals: diet.dailyMeals.map(day => {
              if (day._id === dayId) {
                const newMeals = { ...day };
                const items = [...newMeals[mealType].items];
                if (typeof items[itemIndex] === 'object') {
                  items[itemIndex] = { ...items[itemIndex], completed: !items[itemIndex].completed };
                }
                newMeals[mealType] = { ...newMeals[mealType], items };
                newMeals[mealType].completed = items.every(i => i.completed);
                return newMeals;
              }
              return day;
            })
          };
        }
        return diet;
      }));
      await api.patch(`/diets/${dietId}/meal/${dayId}/${mealType}/item/${itemIndex}/toggle`);
    } catch (error) {
      console.error(error);
      toast.error('Failed to update item');
      loadDiets();
    }
  };

  if (loading) {
    return <Loading size="lg" />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="relative mb-16 overflow-hidden rounded-[2rem] border border-emerald-100 bg-gradient-to-br from-white via-emerald-50 to-amber-50 p-8 shadow-luxury dark:border-slate-700/50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-950">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-lime-200/50 blur-3xl dark:bg-emerald-500/15" />
        <div className="relative flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
        <div>
          <div className="mb-5 inline-flex rounded-full border border-emerald-100 bg-white/80 px-4 py-2 text-xs font-black uppercase tracking-widest text-emerald-700 dark:bg-slate-800/50 dark:border-slate-700 dark:text-emerald-300">Nutrition Zone</div>
          <h1 className="text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-3">Diet <span className="text-emerald-600">Plan.</span></h1>
          <p className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest leading-relaxed">Meal timing, macros, and daily nutrition tracking in one plan.</p>
        </div>
        <button
          onClick={() => setShowPlanner(!showPlanner)}
          className="btn-primary px-8 py-5 rounded-2xl shadow-glow"
        >
          {showPlanner ? 'Close Planner' : <><FiPlus size={18} /> New Diet Plan</>}
        </button>
        </div>
      </div>

      {showPlanner && (
        <div className="mb-12 animate-fade-in-up">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-1 shadow-xl">
            <DietPlanner onDietGenerated={handleDietGenerated} />
          </div>
        </div>
      )}

      {!showPlanner && diets.length === 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-8 items-stretch">
          <div className="text-center py-24 px-8 sm:px-10 bg-slate-50 dark:bg-slate-900/50 rounded-[3rem] border border-slate-100 dark:border-slate-700 shadow-inner">
            <div className="w-24 h-24 bg-emerald-100 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 rounded-3xl flex items-center justify-center mx-auto mb-10 transform -rotate-6 shadow-glow">
              <FaAppleAlt size={46} />
            </div>
            <h3 className="text-4xl font-black text-slate-900 dark:text-white mb-6 uppercase tracking-tighter">Your <span className="text-primary-500">Nutrition.</span></h3>
            <p className="text-sm font-bold text-slate-600 dark:text-slate-400 mb-12 leading-relaxed uppercase tracking-[0.2em] max-w-xl mx-auto">
              Get a personalized diet plan to fuel your workouts and stay healthy.
            </p>
            <button
              onClick={() => setShowPlanner(true)}
              className="btn-primary px-12 py-5 rounded-[1.5rem] shadow-glow"
            >
              <FiPlus size={20} /> Create Plan
            </button>
          </div>

          <div className="relative overflow-hidden rounded-[3rem] border border-emerald-100 bg-gradient-to-br from-emerald-600 via-teal-500 to-lime-400 p-8 sm:p-10 text-white shadow-luxury dark:border-emerald-800/50">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/25 blur-3xl" />
            <div className="absolute -bottom-24 left-8 h-72 w-72 rounded-full bg-amber-300/30 blur-3xl" />
            <div className="relative h-full min-h-[460px] flex flex-col justify-between">
              <div>
                <div className="inline-flex rounded-full border border-white/25 bg-white/15 px-4 py-2 text-[10px] font-black uppercase tracking-[0.26em] text-white/90">
                  Smart Meal Builder
                </div>
                <h4 className="mt-7 max-w-md text-3xl sm:text-4xl font-black uppercase tracking-tighter leading-tight">
                  Balanced macros for training days.
                </h4>
                <p className="mt-4 max-w-md text-sm font-semibold leading-relaxed text-white/80">
                  Protein, carbs, fats, hydration, and snack timing stay organized in one focused nutrition view.
                </p>
              </div>

              <div className="mt-10 grid gap-4">
                {[
                  { label: 'Protein Target', value: '150g', icon: FaDrumstickBite, tone: 'bg-white text-emerald-700' },
                  { label: 'Clean Carbs', value: '220g', icon: FaCarrot, tone: 'bg-amber-100 text-amber-700' },
                  { label: 'Healthy Fats', value: '65g', icon: FaSeedling, tone: 'bg-lime-100 text-lime-700' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between gap-5 rounded-3xl border border-white/20 bg-white/20 p-5 backdrop-blur-xl">
                    <div className="flex items-center gap-4">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-2xl shadow-sm ${item.tone}`}>
                        <item.icon size={20} />
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-[0.24em] text-white/70">{item.label}</p>
                        <p className="mt-1 text-2xl font-black tabular-nums">{item.value}</p>
                      </div>
                    </div>
                    <div className="h-2 w-20 overflow-hidden rounded-full bg-white/20">
                      <div className="h-full w-3/4 rounded-full bg-white" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {!showPlanner && diets.length > 0 && (
        <div className="space-y-8 animate-fade-in-up">
          {diets.map((diet) => (
            <div key={diet._id} className="space-y-6">

              {/* Plan Header Card */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-[2.5rem] p-8 shadow-premium">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
                  <div>
                    <div className="flex items-center gap-4 mb-3">
                      <h3 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">
                        {diet.goal.replace('_', ' ')}
                      </h3>
                      <span className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-[0.2em] ${diet.status === 'active' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-800/50 shadow-sm' : 'bg-slate-50 text-slate-500 border border-slate-100'
                        }`}>
                        {diet.status}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-slate-400 flex items-center gap-3 uppercase tracking-widest">
                      <FiCalendar size={14} className="text-primary-500" /> Created On: {new Date(diet.createdAt).toLocaleDateString()}
                    </p>
                  </div>

                  <button
                    onClick={() => handleDeleteDiet(diet._id)}
                    className="flex items-center gap-2 px-6 py-3 text-xs font-black uppercase tracking-widest text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all border border-slate-50 dark:border-slate-700 rounded-xl"
                  >
                    <FiTrash2 /> Delete Plan
                  </button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-inner">
                  <div className="text-center">
                    <p className="text-xs font-black text-slate-400 dark:text-slate-400 uppercase tracking-[0.2em] mb-3">Daily Calories</p>
                    <p className="text-3xl font-black text-slate-900 dark:text-white tabular-nums">{diet.targetCalories}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs font-black text-slate-400 dark:text-slate-400 uppercase tracking-[0.2em] mb-3">Protein</p>
                    <p className="text-3xl font-black text-primary-500 tabular-nums">{diet.targetProtein}g</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs font-black text-slate-400 dark:text-slate-400 uppercase tracking-[0.2em] mb-3">Carbs</p>
                    <p className="text-3xl font-black text-secondary-500 tabular-nums">{diet.targetCarbs}g</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs font-black text-slate-400 dark:text-slate-400 uppercase tracking-[0.2em] mb-3">Fats</p>
                    <p className="text-3xl font-black text-primary-400 tabular-nums">{diet.targetFats}g</p>
                  </div>
                </div>
              </div>

              {/* Meals Grid */}
              <div className="grid grid-cols-1 gap-6">
                {diet.dailyMeals.map((day, i) => (
                  <div key={day._id || i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-[2.5rem] p-10 shadow-premium">
                    <h4 className="text-xl font-black text-slate-900 dark:text-white mb-10 flex items-center gap-6 uppercase tracking-tighter">
                      <span className="w-12 h-12 rounded-2xl bg-primary-50 dark:bg-primary-900/20 flex items-center justify-center text-sm font-black text-primary-600 dark:text-primary-300 shadow-sm">
                        {i + 1}
                      </span>
                      {new Date(day.date).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}
                    </h4>
                    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6">
                      <MealCard
                        meal={day.breakfast}
                        title="Breakfast"
                        mealTime={MEAL_TIMES.breakfast}
                        onToggleItem={(index) => handleToggleItem(diet._id, day._id, 'breakfast', index)}
                      />
                      <MealCard
                        meal={day.lunch}
                        title="Lunch"
                        mealTime={MEAL_TIMES.lunch}
                        onToggleItem={(index) => handleToggleItem(diet._id, day._id, 'lunch', index)}
                      />
                      {(day.snacks || []).map((snack, snackIndex) => (
                        <MealCard
                          key={snack._id || snackIndex}
                          meal={snack}
                          title={`Snack ${snackIndex + 1}`}
                          mealTime={snackIndex === 0 ? MEAL_TIMES.snack1 : MEAL_TIMES.snack2}
                          isReadOnly={true}
                        />
                      ))}
                      <MealCard
                        meal={day.dinner}
                        title="Dinner"
                        mealTime={MEAL_TIMES.dinner}
                        onToggleItem={(index) => handleToggleItem(diet._id, day._id, 'dinner', index)}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Diet;
