import { useState } from "react";
import Layout from "../components/common/Layout";
import { useApp } from "../context/AppContext";

// Popular workout types with estimated calories per minute
const POPULAR_WORKOUTS = [
    { name: "Running", icon: "🏃", caloriesPerMin: 10 },
    { name: "Cycling", icon: "🚴", caloriesPerMin: 8 },
    { name: "Swimming", icon: "🏊", caloriesPerMin: 12 },
    { name: "Weightlifting", icon: "💪", caloriesPerMin: 6 },
    { name: "Yoga", icon: "🧘", caloriesPerMin: 3 },
    { name: "HIIT", icon: "⚡", caloriesPerMin: 15 },
    { name: "Walking", icon: "🚶", caloriesPerMin: 4 },
    { name: "Rowing", icon: "🚣", caloriesPerMin: 9 },
    { name: "Dancing", icon: "💃", caloriesPerMin: 7 },
    { name: "Basketball", icon: "🏀", caloriesPerMin: 10 },
    { name: "Soccer", icon: "⚽", caloriesPerMin: 11 },
    { name: "Tennis", icon: "🎾", caloriesPerMin: 9 },
    { name: "Boxing", icon: "🥊", caloriesPerMin: 13 },
    { name: "Pilates", icon: "🤸", caloriesPerMin: 4 },
    { name: "CrossFit", icon: "🔥", caloriesPerMin: 14 },
    { name: "Rock Climbing", icon: "🧗", caloriesPerMin: 11 },
];

export default function Workouts() {
    const { workouts, addWorkout, deleteWorkout } = useApp();
    const [formData, setFormData] = useState({
        type: "",
        duration: "",
        caloriesBurned: "",
    });
    const [showWorkoutModal, setShowWorkoutModal] = useState(false);
    const [showCustomInput, setShowCustomInput] = useState(false);
    const [customWorkoutName, setCustomWorkoutName] = useState("");

    const handleWorkoutSelect = (workout) => {
        setFormData({ ...formData, type: workout.name });
        setShowWorkoutModal(false);
        setShowCustomInput(false);
        // Auto-calculate calories if duration is already set
        if (formData.duration) {
            const estimatedCalories = Math.round(parseInt(formData.duration) * workout.caloriesPerMin);
            setFormData(prev => ({ ...prev, caloriesBurned: estimatedCalories.toString() }));
        }
    };

    const handleCustomWorkout = () => {
        setShowCustomInput(true);
        setShowWorkoutModal(false);
    };

    const handleCustomSubmit = () => {
        if (customWorkoutName.trim()) {
            setFormData({ ...formData, type: customWorkoutName.trim() });
            setShowCustomInput(false);
            setCustomWorkoutName("");
        }
    };

    const handleDurationChange = (e) => {
        const duration = e.target.value;
        setFormData({ ...formData, duration });
        
        // Auto-calculate calories if workout type is selected and has a known workout
        if (duration && formData.type) {
            const workout = POPULAR_WORKOUTS.find(w => w.name === formData.type);
            if (workout) {
                const estimatedCalories = Math.round(parseInt(duration) * workout.caloriesPerMin);
                setFormData(prev => ({ ...prev, duration, caloriesBurned: estimatedCalories.toString() }));
                return;
            }
        }
        setFormData(prev => ({ ...prev, duration }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.type || !formData.duration || !formData.caloriesBurned) return;

        addWorkout({
            type: formData.type,
            duration: parseInt(formData.duration),
            caloriesBurned: parseInt(formData.caloriesBurned),
            date: new Date().toISOString(),
        });

        setFormData({ type: "", duration: "", caloriesBurned: "" });
        setShowCustomInput(false);
        setCustomWorkoutName("");
    };

    return (
        <Layout>
            <div className="px-4 py-6 sm:px-0">
                <h1 className="text-3xl font-display font-bold text-white mb-6 animate-slide-down">Workout Tracker</h1>

                {/* Add Workout Form */}
                <div className="bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm p-6 mb-8 animate-slide-up">
                    <h2 className="text-xl font-semibold text-white mb-4">Log a Workout</h2>
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-4 items-end">
                        <div className="sm:col-span-2">
                            <label className="block text-sm font-medium text-slate-300 mb-1">Workout Type</label>
                            <button
                                type="button"
                                onClick={() => setShowWorkoutModal(true)}
                                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-left text-white placeholder-slate-500 focus:outline-none focus:border-green-500 focus:bg-white/10 transition-all duration-300 hover:bg-white/10 flex items-center justify-between"
                            >
                                <span className={formData.type ? "text-white" : "text-slate-500"}>
                                    {formData.type || "Select or type a workout"}
                                </span>
                                <span className="text-slate-400">▼</span>
                            </button>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-1">Duration (min)</label>
                            <input
                                type="number"
                                value={formData.duration}
                                onChange={handleDurationChange}
                                placeholder="30"
                                min="1"
                                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-green-500 focus:bg-white/10 transition-all duration-300 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-1">Calories</label>
                            <input
                                type="number"
                                value={formData.caloriesBurned}
                                onChange={(e) => setFormData({ ...formData, caloriesBurned: e.target.value })}
                                placeholder="300"
                                min="0"
                                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-green-500 focus:bg-white/10 transition-all duration-300 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                            />
                        </div>
                        <div className="sm:col-span-4 mt-2 sm:mt-0">
                            <button
                                type="submit"
                                disabled={!formData.type || !formData.duration || !formData.caloriesBurned}
                                className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-green-600 to-teal-600 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-green-500/30 hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                            >
                                Log Workout
                            </button>
                        </div>
                    </form>
                </div>

                {/* Workout Selection Modal */}
                {showWorkoutModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in" onClick={() => setShowWorkoutModal(false)}>
                        <div className="bg-slate-800 border border-white/20 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden animate-slide-up" onClick={(e) => e.stopPropagation()}>
                            <div className="p-6 border-b border-white/10 flex justify-between items-center">
                                <h3 className="text-xl font-bold text-white">Select Workout Type</h3>
                                <button
                                    onClick={() => setShowWorkoutModal(false)}
                                    className="text-slate-400 hover:text-white transition-colors text-2xl leading-none"
                                >
                                    ×
                                </button>
                            </div>
                            <div className="p-6 overflow-y-auto max-h-[60vh]">
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
                                    {POPULAR_WORKOUTS.map((workout) => (
                                        <button
                                            key={workout.name}
                                            onClick={() => handleWorkoutSelect(workout)}
                                            className="p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-green-500/50 transition-all duration-200 text-left group"
                                        >
                                            <div className="flex items-center gap-3">
                                                <span className="text-2xl">{workout.icon}</span>
                                                <div>
                                                    <p className="font-medium text-white group-hover:text-green-400 transition-colors">{workout.name}</p>
                                                    <p className="text-xs text-slate-400">~{workout.caloriesPerMin} cal/min</p>
                                                </div>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                                <button
                                    onClick={handleCustomWorkout}
                                    className="w-full p-4 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-xl hover:from-purple-500/30 hover:to-pink-500/30 transition-all duration-200 text-left"
                                >
                                    <div className="flex items-center gap-3">
                                        <span className="text-2xl">✏️</span>
                                        <div>
                                            <p className="font-medium text-white">Custom Workout</p>
                                            <p className="text-xs text-slate-400">Type your own workout name</p>
                                        </div>
                                    </div>
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Custom Workout Input Modal */}
                {showCustomInput && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in" onClick={() => { setShowCustomInput(false); setCustomWorkoutName(""); }}>
                        <div className="bg-slate-800 border border-white/20 rounded-2xl shadow-2xl max-w-md w-full animate-slide-up" onClick={(e) => e.stopPropagation()}>
                            <div className="p-6 border-b border-white/10 flex justify-between items-center">
                                <h3 className="text-xl font-bold text-white">Custom Workout</h3>
                                <button
                                    onClick={() => { setShowCustomInput(false); setCustomWorkoutName(""); }}
                                    className="text-slate-400 hover:text-white transition-colors text-2xl leading-none"
                                >
                                    ×
                                </button>
                            </div>
                            <div className="p-6">
                                <label className="block text-sm font-medium text-slate-300 mb-2">Workout Name</label>
                                <input
                                    type="text"
                                    value={customWorkoutName}
                                    onChange={(e) => setCustomWorkoutName(e.target.value)}
                                    placeholder="e.g., Zumba, Kickboxing, Pilates"
                                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:bg-white/10 transition-all duration-300"
                                    autoFocus
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            e.preventDefault();
                                            handleCustomSubmit();
                                        }
                                    }}
                                />
                                <div className="flex gap-3 mt-4">
                                    <button
                                        onClick={handleCustomSubmit}
                                        disabled={!customWorkoutName.trim()}
                                        className="flex-1 px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium rounded-xl hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        Add
                                    </button>
                                    <button
                                        onClick={() => { setShowCustomInput(false); setCustomWorkoutName(""); }}
                                        className="px-4 py-3 bg-white/5 border border-white/10 text-white font-medium rounded-xl hover:bg-white/10 transition-all duration-300"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Workout Statistics */}
                {workouts.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 animate-fade-in">
                        <div className="bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm p-4">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                                    <span className="text-xl">🏋️</span>
                                </div>
                                <div>
                                    <p className="text-xs text-slate-400">Total Workouts</p>
                                    <p className="text-lg font-bold text-white">{workouts.length}</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm p-4">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                                    <span className="text-xl">⏱️</span>
                                </div>
                                <div>
                                    <p className="text-xs text-slate-400">Total Minutes</p>
                                    <p className="text-lg font-bold text-white">
                                        {workouts.reduce((sum, w) => sum + (w.duration || 0), 0)}
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm p-4">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center">
                                    <span className="text-xl">🔥</span>
                                </div>
                                <div>
                                    <p className="text-xs text-slate-400">Total Calories</p>
                                    <p className="text-lg font-bold text-white">
                                        {workouts.reduce((sum, w) => sum + (w.caloriesBurned || 0), 0)}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Workout History */}
                <div className="bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm p-6 animate-fade-in">
                    <h2 className="text-xl font-semibold text-white mb-4">Workout History</h2>
                    {workouts.length === 0 ? (
                        <div className="text-center py-12">
                            <div className="text-6xl mb-4">🏋️</div>
                            <p className="text-slate-400 mb-2">No workouts logged yet.</p>
                            <p className="text-slate-500 text-sm">Log your first workout above!</p>
                        </div>
                    ) : (
                        <ul className="divide-y divide-white/10 space-y-2">
                            {workouts
                                .sort((a, b) => new Date(b.date) - new Date(a.date))
                                .map((workout) => (
                                <li key={workout.id} className="py-4 flex justify-between items-center hover:bg-white/5 rounded-lg px-3 transition-all duration-200 border border-transparent hover:border-white/10">
                                    <div className="flex-1">
                                        <p className="font-medium text-white mb-1">{workout.type}</p>
                                        <div className="flex flex-wrap gap-3 text-xs text-slate-400">
                                            <span className="flex items-center gap-1">
                                                <span className="text-blue-400">⏱️</span>
                                                {workout.duration} mins
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <span className="text-orange-400">🔥</span>
                                                {workout.caloriesBurned} kcal burned
                                            </span>
                                            <span className="text-slate-500">
                                                {new Date(workout.date).toLocaleDateString('en-US', { 
                                                    weekday: 'short', 
                                                    month: 'short', 
                                                    day: 'numeric' 
                                                })}
                                            </span>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => deleteWorkout(workout.id)}
                                        className="ml-4 px-3 py-2 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-lg text-sm font-medium transition-all duration-200 border border-red-500/20 hover:border-red-500/40"
                                    >
                                        Remove
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </Layout>
    );
}
