import { Link, useLocation } from "react-router-dom";
import { doSignOut } from "../../firebase/auth";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = async () => {
        try {
            await doSignOut();
            navigate("/login");
        } catch (err) {
            console.error("Logout failed:", err);
        }
    };

    const isActive = (path) => {
        return location.pathname === path
            ? "text-purple-400 font-bold bg-white/10 rounded-lg"
            : "text-slate-300 hover:text-purple-400 hover:bg-white/5 rounded-lg";
    };

    return (
        <nav className="bg-white/5 border-b border-white/10 backdrop-blur-sm sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex-shrink-0 flex items-center gap-2">
                            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-lg transform -rotate-6 shadow-lg">
                                💪
                            </div>
                            <span className="font-display font-bold text-xl bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                                FITTRACK
                            </span>
                        </Link>
                        <div className="hidden sm:ml-8 sm:flex sm:space-x-4">
                            <Link to="/" className={`inline-flex items-center px-3 py-2 text-sm font-medium transition-all duration-200 ${isActive("/")}`}>
                                Dashboard
                            </Link>
                            <Link to="/nutrition" className={`inline-flex items-center px-3 py-2 text-sm font-medium transition-all duration-200 ${isActive("/nutrition")}`}>
                                Nutrition
                            </Link>
                            <Link to="/workouts" className={`inline-flex items-center px-3 py-2 text-sm font-medium transition-all duration-200 ${isActive("/workouts")}`}>
                                Workouts
                            </Link>
                            <Link to="/goals" className={`inline-flex items-center px-3 py-2 text-sm font-medium transition-all duration-200 ${isActive("/goals")}`}>
                                Goals
                            </Link>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <Link to="/profile" className={`px-3 py-2 text-sm font-medium transition-all duration-200 ${isActive("/profile")}`}>
                            Profile
                        </Link>
                        <button
                            onClick={handleLogout}
                            className="px-4 py-2 bg-white/10 text-white font-medium rounded-lg hover:bg-white/20 transition-all duration-200 text-sm border border-white/10"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
