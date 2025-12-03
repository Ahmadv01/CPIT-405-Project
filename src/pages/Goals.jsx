import { useState, useEffect } from "react";
import Layout from "../components/common/Layout";
import { useApp } from "../context/AppContext";

export default function Goals() {
    const { goals, updateGoals } = useApp();
    const [formData, setFormData] = useState(goals);
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        setFormData(goals);
    }, [goals]);

    const handleSubmit = (e) => {
        e.preventDefault();
        updateGoals({
            dailyCalories: parseInt(formData.dailyCalories),
            dailyProtein: parseInt(formData.dailyProtein),
            targetWeight: parseFloat(formData.targetWeight),
        });
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    return (
        <Layout>
            <div className="px-4 py-6 sm:px-0">
                <h1 className="text-3xl font-display font-bold text-white mb-6 animate-slide-down">Fitness Goals</h1>

                <div className="bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm p-6 max-w-2xl animate-slide-up">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-1">
                                Daily Calorie Goal (kcal)
                            </label>
                            <input
                                type="number"
                                value={formData.dailyCalories}
                                onChange={(e) => setFormData({ ...formData, dailyCalories: e.target.value })}
                                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:bg-white/10 transition-all duration-300"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-1">
                                Daily Protein Goal (g)
                            </label>
                            <input
                                type="number"
                                value={formData.dailyProtein}
                                onChange={(e) => setFormData({ ...formData, dailyProtein: e.target.value })}
                                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:bg-white/10 transition-all duration-300"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-1">
                                Target Weight (kg)
                            </label>
                            <input
                                type="number"
                                step="0.1"
                                value={formData.targetWeight}
                                onChange={(e) => setFormData({ ...formData, targetWeight: e.target.value })}
                                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:bg-white/10 transition-all duration-300"
                            />
                        </div>

                        <div className="flex items-center gap-4">
                            <button
                                type="submit"
                                className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-purple-500/30 hover:-translate-y-0.5 transition-all duration-300"
                            >
                                Save Goals
                            </button>
                            {saved && <span className="text-green-400 font-medium animate-fade-in">Saved successfully!</span>}
                        </div>
                    </form>
                </div>
            </div>
        </Layout>
    );
}
