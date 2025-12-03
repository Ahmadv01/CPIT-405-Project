import Layout from "../components/common/Layout";
import { auth } from "../firebase/firebase";
import { useApp } from "../context/AppContext";

export default function Profile() {
    const { meals, workouts, goals } = useApp();
    const user = auth.currentUser;

    const totalWorkouts = workouts.length;
    const totalMealsLogged = meals.length;

    return (
        <Layout>
            <div className="px-4 py-6 sm:px-0">
                <h1 className="text-3xl font-display font-bold text-white mb-6 animate-slide-down">User Profile</h1>

                <div className="bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm overflow-hidden animate-slide-up">
                    <div className="px-4 py-5 sm:px-6 border-b border-white/10">
                        <h3 className="text-lg leading-6 font-medium text-white">Account Information</h3>
                    </div>
                    <div className="px-4 py-5 sm:p-6">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-2xl">
                                {user?.email?.[0]?.toUpperCase() || 'U'}
                            </div>
                            <div>
                                <h4 className="text-lg font-semibold text-white">{user?.email || 'User'}</h4>
                                <p className="text-sm text-slate-400">Member since {user?.metadata?.creationTime ? new Date(user.metadata.creationTime).toLocaleDateString() : 'N/A'}</p>
                            </div>
                        </div>
                        <dl className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
                            <div className="sm:col-span-1">
                                <dt className="text-sm font-medium text-slate-400 mb-1">Email address</dt>
                                <dd className="text-sm text-white bg-white/5 px-3 py-2 rounded-lg border border-white/10">{user?.email || 'N/A'}</dd>
                            </div>
                            <div className="sm:col-span-1">
                                <dt className="text-sm font-medium text-slate-400 mb-1">User ID</dt>
                                <dd className="text-sm text-white bg-white/5 px-3 py-2 rounded-lg border border-white/10 font-mono text-xs break-all">{user?.uid || 'N/A'}</dd>
                            </div>
                        </dl>
                    </div>
                </div>

                <div className="mt-8 bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm overflow-hidden animate-fade-in">
                    <div className="px-4 py-5 sm:px-6 border-b border-white/10">
                        <h3 className="text-lg leading-6 font-medium text-white">Statistics Overview</h3>
                    </div>
                    <div className="px-4 py-5 sm:p-6">
                        <dl className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                            <div className="px-4 py-5 bg-gradient-to-br from-green-500/10 to-teal-500/10 border border-green-500/20 rounded-xl overflow-hidden sm:p-6 hover:bg-green-500/15 transition-all duration-300 hover:scale-105">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                                        <span className="text-xl">🏋️</span>
                                    </div>
                                    <dt className="text-sm font-medium text-slate-300 truncate">Total Workouts</dt>
                                </div>
                                <dd className="text-3xl font-bold text-white">{totalWorkouts}</dd>
                            </div>
                            <div className="px-4 py-5 bg-gradient-to-br from-orange-500/10 to-red-500/10 border border-orange-500/20 rounded-xl overflow-hidden sm:p-6 hover:bg-orange-500/15 transition-all duration-300 hover:scale-105">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center">
                                        <span className="text-xl">🍽️</span>
                                    </div>
                                    <dt className="text-sm font-medium text-slate-300 truncate">Meals Logged</dt>
                                </div>
                                <dd className="text-3xl font-bold text-white">{totalMealsLogged}</dd>
                            </div>
                            <div className="px-4 py-5 bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-xl overflow-hidden sm:p-6 hover:bg-purple-500/15 transition-all duration-300 hover:scale-105">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                                        <span className="text-xl">⚖️</span>
                                    </div>
                                    <dt className="text-sm font-medium text-slate-300 truncate">Target Weight</dt>
                                </div>
                                <dd className="text-3xl font-bold text-white">{goals.targetWeight} kg</dd>
                            </div>
                        </dl>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
