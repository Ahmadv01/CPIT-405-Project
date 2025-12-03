import { useState } from "react";
import Layout from "../components/common/Layout";
import { searchFood } from "../services/nutritionService";
import { useApp } from "../context/AppContext";

export default function Nutrition() {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const { meals, addMeal, deleteMeal } = useApp();

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!query.trim()) {
            setError("Please enter a food name to search");
            return;
        }

        setLoading(true);
        setError(null);
        setResults([]);
        
        try {
            const foods = await searchFood(query);
            if (foods.length === 0) {
                setError("No foods found. Try a different search term.");
            } else {
                setResults(foods);
            }
        } catch (error) {
            console.error("Search failed", error);
            setError(error.message || "Failed to search for food. Please check your API key and try again.");
        } finally {
            setLoading(false);
        }
    };



    const handleAddFood = (food) => {
        const newMeal = {
            name: food.name,
            calories: food.calories || 0,
            protein: food.protein || 0,
            carbohydrates: food.carbohydrates || 0,
            fat: food.fat || 0,
            fiber: food.fiber || 0,
            sugar: food.sugar || 0,
            date: new Date().toISOString(),
        };
        addMeal(newMeal);
        setResults([]); // Clear results after adding
        setQuery("");
        setError(null);
    };

    // Calculate totals for today
    const today = new Date().toDateString();
    const todaysMeals = meals.filter(meal => new Date(meal.date).toDateString() === today);
    const totalCalories = todaysMeals.reduce((sum, meal) => sum + (meal.calories || 0), 0);
    const totalProtein = todaysMeals.reduce((sum, meal) => sum + (meal.protein || 0), 0);
    const totalCarbs = todaysMeals.reduce((sum, meal) => sum + (meal.carbohydrates || 0), 0);
    const totalFat = todaysMeals.reduce((sum, meal) => sum + (meal.fat || 0), 0);

    return (
        <Layout>
            <div className="px-4 py-6 sm:px-0">
                <h1 className="text-3xl font-display font-bold text-white mb-6 animate-slide-down">Nutrition Tracker</h1>

                {/* Search Section */}
                <div className="bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm p-6 mb-8 animate-slide-up">
                    <h2 className="text-xl font-semibold text-white mb-4">Add a Meal</h2>
                    <form onSubmit={handleSearch} className="flex gap-4">
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search for food (e.g., 'Apple', 'Chicken Breast')"
                            className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:bg-white/10 transition-all duration-300"
                        />
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-purple-500/30 hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? "Searching..." : "Search"}
                        </button>
                    </form>

                    {/* Error Message */}
                    {error && (
                        <div className="mt-4 p-4 bg-red-500/10 border border-red-500/30 rounded-xl">
                            <p className="text-red-400 text-sm">{error}</p>
                        </div>
                    )}

                    {/* Search Results */}
                    {results.length > 0 && (
                        <div className="mt-6 border-t border-white/10 pt-4">
                            <h3 className="text-lg font-medium text-white mb-3">
                                Search Results ({results.length})
                            </h3>
                            <ul className="divide-y divide-white/10 space-y-2">
                                {results.map((food, index) => (
                                    <li key={index} className="py-3 flex justify-between items-center hover:bg-white/5 rounded-lg px-3 transition-all duration-200 border border-transparent hover:border-white/10">
                                        <div className="flex-1">
                                            <p className="font-medium text-white mb-1">{food.name}</p>
                                            <div className="flex flex-wrap gap-3 text-xs text-slate-400">
                                                <span className="flex items-center gap-1">
                                                    <span className="text-orange-400">🔥</span>
                                                    {Math.round(food.calories || 0)} kcal
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <span className="text-blue-400">🥩</span>
                                                    P: {Math.round(food.protein || 0)}g
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <span className="text-green-400">🌾</span>
                                                    C: {Math.round(food.carbohydrates || 0)}g
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <span className="text-yellow-400">🧈</span>
                                                    F: {Math.round(food.fat || 0)}g
                                                </span>
                                                {(food.fiber > 0 || food.sugar > 0) && (
                                                    <>
                                                        {food.fiber > 0 && (
                                                            <span>Fib: {Math.round(food.fiber)}g</span>
                                                        )}
                                                        {food.sugar > 0 && (
                                                            <span>Sug: {Math.round(food.sugar)}g</span>
                                                        )}
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => handleAddFood(food)}
                                            className="ml-4 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium rounded-lg hover:shadow-lg hover:shadow-purple-500/30 hover:-translate-y-0.5 transition-all duration-300 text-sm"
                                        >
                                            Add
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Loading State */}
                    {loading && (
                        <div className="mt-6 flex items-center justify-center py-8">
                            <div className="flex flex-col items-center gap-3">
                                <div className="w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                                <p className="text-slate-400 text-sm">Searching for foods...</p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Daily Summary Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8 animate-fade-in">
                    <div className="bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center">
                                <span className="text-xl">🔥</span>
                            </div>
                            <div>
                                <p className="text-xs text-slate-400">Calories</p>
                                <p className="text-lg font-bold text-white">{Math.round(totalCalories)}</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                                <span className="text-xl">🥩</span>
                            </div>
                            <div>
                                <p className="text-xs text-slate-400">Protein</p>
                                <p className="text-lg font-bold text-white">{Math.round(totalProtein)}g</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                                <span className="text-xl">🌾</span>
                            </div>
                            <div>
                                <p className="text-xs text-slate-400">Carbs</p>
                                <p className="text-lg font-bold text-white">{Math.round(totalCarbs)}g</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                                <span className="text-xl">🧈</span>
                            </div>
                            <div>
                                <p className="text-xs text-slate-400">Fat</p>
                                <p className="text-lg font-bold text-white">{Math.round(totalFat)}g</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Daily Log */}
                <div className="bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm p-6 animate-fade-in">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-semibold text-white">Today's Meals</h2>
                        <div className="text-sm text-slate-400">
                            {todaysMeals.length} {todaysMeals.length === 1 ? 'meal' : 'meals'} logged
                        </div>
                    </div>

                    {todaysMeals.length === 0 ? (
                        <div className="text-center py-12">
                            <div className="text-6xl mb-4">🍽️</div>
                            <p className="text-slate-400 mb-2">No meals logged yet today.</p>
                            <p className="text-slate-500 text-sm">Search for foods above to start tracking!</p>
                        </div>
                    ) : (
                        <ul className="divide-y divide-white/10 space-y-2">
                            {todaysMeals.map((meal) => (
                                <li key={meal.id} className="py-4 flex justify-between items-center hover:bg-white/5 rounded-lg px-3 transition-all duration-200 border border-transparent hover:border-white/10">
                                    <div className="flex-1">
                                        <p className="font-medium text-white mb-1">{meal.name}</p>
                                        <div className="flex flex-wrap gap-3 text-xs text-slate-400">
                                            <span className="flex items-center gap-1">
                                                <span className="text-orange-400">🔥</span>
                                                {Math.round(meal.calories || 0)} kcal
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <span className="text-blue-400">🥩</span>
                                                P: {Math.round(meal.protein || 0)}g
                                            </span>
                                            {meal.carbohydrates > 0 && (
                                                <span className="flex items-center gap-1">
                                                    <span className="text-green-400">🌾</span>
                                                    C: {Math.round(meal.carbohydrates)}g
                                                </span>
                                            )}
                                            {meal.fat > 0 && (
                                                <span className="flex items-center gap-1">
                                                    <span className="text-yellow-400">🧈</span>
                                                    F: {Math.round(meal.fat)}g
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => deleteMeal(meal.id)}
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
