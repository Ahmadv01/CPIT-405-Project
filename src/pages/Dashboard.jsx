import Layout from "../components/common/Layout";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function Dashboard() {
  const { meals, workouts, goals } = useApp();

  // Calculate daily totals
  const today = new Date().toDateString();
  const todaysMeals = meals.filter(meal => new Date(meal.date).toDateString() === today);

  const caloriesConsumed = todaysMeals.reduce((sum, meal) => sum + meal.calories, 0);
  const proteinConsumed = todaysMeals.reduce((sum, meal) => sum + meal.protein, 0);

  // Calculate weekly workouts
  const oneWeekAgo = new Date();
  oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
  const weeklyWorkouts = workouts.filter(workout => new Date(workout.date) > oneWeekAgo).length;

  return (
    <Layout>
      <div className="px-4 py-6 sm:px-0">
        <div className="mb-8 animate-slide-down">
          <h1 className="text-3xl font-display font-bold text-white">Welcome Back!</h1>
          <p className="mt-2 text-slate-400">Here's your daily overview.</p>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8 animate-slide-up">
          {/* Calories Card */}
          <div className="bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm overflow-hidden hover:bg-white/10 transition-all duration-300">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0 bg-orange-500/20 rounded-xl p-3 border border-orange-500/20">
                  <span className="text-2xl">🔥</span>
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-slate-400 truncate">Calories Consumed</dt>
                    <dd>
                      <div className="text-lg font-medium text-white">
                        {Math.round(caloriesConsumed)} / {goals.dailyCalories}
                      </div>
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
            <div className="bg-white/5 px-5 py-3 border-t border-white/5">
              <div className="text-sm">
                <Link to="/nutrition" className="font-medium text-orange-400 hover:text-orange-300 transition-colors">
                  View details
                </Link>
              </div>
            </div>
          </div>

          {/* Protein Card */}
          <div className="bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm overflow-hidden hover:bg-white/10 transition-all duration-300">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0 bg-blue-500/20 rounded-xl p-3 border border-blue-500/20">
                  <span className="text-2xl">🥩</span>
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-slate-400 truncate">Protein</dt>
                    <dd>
                      <div className="text-lg font-medium text-white">
                        {Math.round(proteinConsumed)}g / {goals.dailyProtein}g
                      </div>
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
            <div className="bg-white/5 px-5 py-3 border-t border-white/5">
              <div className="text-sm">
                <Link to="/nutrition" className="font-medium text-blue-400 hover:text-blue-300 transition-colors">
                  View details
                </Link>
              </div>
            </div>
          </div>

          {/* Workouts Card */}
          <div className="bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm overflow-hidden hover:bg-white/10 transition-all duration-300">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0 bg-green-500/20 rounded-xl p-3 border border-green-500/20">
                  <span className="text-2xl">🏋️</span>
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-slate-400 truncate">Workouts This Week</dt>
                    <dd>
                      <div className="text-lg font-medium text-white">{weeklyWorkouts}</div>
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
            <div className="bg-white/5 px-5 py-3 border-t border-white/5">
              <div className="text-sm">
                <Link to="/workouts" className="font-medium text-green-400 hover:text-green-300 transition-colors">
                  Log workout
                </Link>
              </div>
            </div>
          </div>

          {/* Weight Card */}
          <div className="bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm overflow-hidden hover:bg-white/10 transition-all duration-300">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0 bg-purple-500/20 rounded-xl p-3 border border-purple-500/20">
                  <span className="text-2xl">⚖️</span>
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-slate-400 truncate">Target Weight</dt>
                    <dd>
                      <div className="text-lg font-medium text-white">{goals.targetWeight} kg</div>
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
            <div className="bg-white/5 px-5 py-3 border-t border-white/5">
              <div className="text-sm">
                <Link to="/goals" className="font-medium text-purple-400 hover:text-purple-300 transition-colors">
                  Update goal
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade-in">
          {/* Recent Meals */}
          <div className="bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm overflow-hidden">
            <div className="px-4 py-5 sm:px-6 border-b border-white/10 flex justify-between items-center">
              <h3 className="text-lg leading-6 font-medium text-white">Recent Meals</h3>
              <Link to="/nutrition" className="text-sm text-purple-400 hover:text-purple-300 transition-colors">
                View all →
              </Link>
            </div>
            <ul className="divide-y divide-white/10">
              {todaysMeals.length === 0 ? (
                <li className="px-4 py-8 sm:px-6 text-center">
                  <div className="text-4xl mb-2">🍽️</div>
                  <p className="text-slate-500 text-sm">No meals logged today.</p>
                  <Link to="/nutrition" className="text-purple-400 hover:text-purple-300 text-sm mt-2 inline-block">
                    Start tracking →
                  </Link>
                </li>
              ) : (
                todaysMeals.slice(0, 5).map((meal) => (
                  <li key={meal.id} className="px-4 py-4 sm:px-6 hover:bg-white/5 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="text-sm font-medium text-white truncate">{meal.name}</div>
                        <div className="text-xs text-slate-400 mt-1">
                          P: {Math.round(meal.protein || 0)}g | C: {Math.round(meal.carbohydrates || 0)}g | F: {Math.round(meal.fat || 0)}g
                        </div>
                      </div>
                      <div className="ml-2 flex-shrink-0">
                        <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/20">
                          {Math.round(meal.calories || 0)} kcal
                        </span>
                      </div>
                    </div>
                  </li>
                ))
              )}
            </ul>
          </div>

          {/* Recent Workouts */}
          <div className="bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm overflow-hidden">
            <div className="px-4 py-5 sm:px-6 border-b border-white/10 flex justify-between items-center">
              <h3 className="text-lg leading-6 font-medium text-white">Recent Workouts</h3>
              <Link to="/workouts" className="text-sm text-green-400 hover:text-green-300 transition-colors">
                View all →
              </Link>
            </div>
            <ul className="divide-y divide-white/10">
              {workouts.length === 0 ? (
                <li className="px-4 py-8 sm:px-6 text-center">
                  <div className="text-4xl mb-2">🏋️</div>
                  <p className="text-slate-500 text-sm">No workouts logged yet.</p>
                  <Link to="/workouts" className="text-green-400 hover:text-green-300 text-sm mt-2 inline-block">
                    Log workout →
                  </Link>
                </li>
              ) : (
                workouts.slice(0, 5).map((workout) => (
                  <li key={workout.id} className="px-4 py-4 sm:px-6 hover:bg-white/5 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="text-sm font-medium text-white truncate">{workout.type}</div>
                        <div className="text-xs text-slate-400 mt-1">
                          {workout.duration} mins | {new Date(workout.date).toLocaleDateString()}
                        </div>
                      </div>
                      <div className="ml-2 flex-shrink-0">
                        <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-500/20 text-green-400 border border-green-500/20">
                          {workout.caloriesBurned} kcal
                        </span>
                      </div>
                    </div>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>
      </div>
    </Layout>
  );
}
