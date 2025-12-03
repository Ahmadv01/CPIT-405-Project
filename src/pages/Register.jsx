import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { doCreateUserWithEmailAndPassword, doSignInWithGoogle } from "../firebase/auth";

export default function Register() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        setError("");

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        if (password.length < 6) {
            setError("Password must be at least 6 characters");
            return;
        }

        setLoading(true);
        try {
            await doCreateUserWithEmailAndPassword(email, password);
            navigate("/dashboard");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleRegister = async () => {
        setError("");
        setLoading(true);
        try {
            await doSignInWithGoogle();
            navigate("/dashboard");
        } catch (err) {
            console.error("Google Sign-In Error:", err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const getPasswordStrength = () => {
        if (password.length === 0) return 0;
        if (password.length < 4) return 1;
        if (password.length < 6) return 2;
        if (password.length < 8) return 3;
        return 4;
    };

    const strength = getPasswordStrength();

    return (
        <div className="min-h-screen flex bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=Inter:wght@300;400;500;600;700&display=swap');
                
                body {
                    font-family: 'Inter', sans-serif;
                }
                
                .font-display {
                    font-family: 'Archivo Black', sans-serif;
                }
                
                @keyframes slideRight {
                    from {
                        opacity: 0;
                        transform: translateX(-30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }
                
                @keyframes slideDown {
                    from {
                        opacity: 0;
                        transform: translateY(-30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                
                @keyframes slideUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                
                @keyframes fadeIn {
                    from { opacity: 0; transform: scale(0.95); }
                    to { opacity: 1; transform: scale(1); }
                }
                
                @keyframes pulse-glow {
                    0%, 100% { opacity: 0.3; transform: scale(1); }
                    50% { opacity: 0.5; transform: scale(1.1); }
                }
                
                @keyframes shimmer {
                    0% { left: -100%; }
                    100% { left: 100%; }
                }
                
                .animate-slide-right {
                    animation: slideRight 0.8s ease backwards;
                }
                
                .animate-slide-right-1 {
                    animation: slideRight 0.8s ease 0.1s backwards;
                }
                
                .animate-slide-right-2 {
                    animation: slideRight 0.8s ease 0.2s backwards;
                }
                
                .animate-slide-right-3 {
                    animation: slideRight 0.8s ease 0.3s backwards;
                }
                
                .animate-slide-right-4 {
                    animation: slideRight 0.8s ease 0.4s backwards;
                }
                
                .animate-slide-down {
                    animation: slideDown 0.8s cubic-bezier(0.16, 1, 0.3, 1);
                }
                
                .animate-slide-down-delay {
                    animation: slideDown 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.1s backwards;
                }
                
                .animate-slide-up {
                    animation: slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s backwards;
                }
                
                .animate-fade-in {
                    animation: fadeIn 1s ease 0.5s backwards;
                }
                
                .animate-pulse-glow {
                    animation: pulse-glow 8s ease-in-out infinite;
                }
                
                .shimmer-effect::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: -100%;
                    width: 100%;
                    height: 100%;
                    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
                    animation: shimmer 2s ease-in-out infinite;
                }
            `}</style>

            {/* Animated background blobs */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-glow"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-glow" style={{ animationDelay: '2s' }}></div>
            <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-glow" style={{ animationDelay: '4s' }}></div>

            {/* Left Side - Benefits */}
            <div className="hidden lg:flex flex-1 items-center justify-center p-16 relative z-10">
                <div className="max-w-lg animate-fade-in">
                    <h2 className="font-display text-6xl text-white mb-8 leading-tight tracking-tight">
                        TRANSFORM YOUR{' '}
                        <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                            FITNESS JOURNEY
                        </span>
                    </h2>

                    <div className="space-y-6">
                        <div className="flex items-start gap-4 animate-slide-right-1">
                            <div className="w-14 h-14 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl flex items-center justify-center text-3xl flex-shrink-0 border border-purple-500/20">
                                📊
                            </div>
                            <div>
                                <h3 className="text-white text-xl font-bold mb-1">Track Everything</h3>
                                <p className="text-slate-400 leading-relaxed">
                                    Monitor workouts, meals, and progress with comprehensive tracking tools
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4 animate-slide-right-2">
                            <div className="w-14 h-14 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl flex items-center justify-center text-3xl flex-shrink-0 border border-purple-500/20">
                                🎯
                            </div>
                            <div>
                                <h3 className="text-white text-xl font-bold mb-1">Set & Achieve Goals</h3>
                                <p className="text-slate-400 leading-relaxed">
                                    Create personalized fitness goals and watch yourself reach new milestones
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4 animate-slide-right-3">
                            <div className="w-14 h-14 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl flex items-center justify-center text-3xl flex-shrink-0 border border-purple-500/20">
                                🍎
                            </div>
                            <div>
                                <h3 className="text-white text-xl font-bold mb-1">Nutrition Insights</h3>
                                <p className="text-slate-400 leading-relaxed">
                                    Access real nutritional data and make informed dietary choices
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4 animate-slide-right-4">
                            <div className="w-14 h-14 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl flex items-center justify-center text-3xl flex-shrink-0 border border-purple-500/20">
                                📈
                            </div>
                            <div>
                                <h3 className="text-white text-xl font-bold mb-1">See Your Progress</h3>
                                <p className="text-slate-400 leading-relaxed">
                                    Visualize your transformation with detailed analytics and reports
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="flex-1 flex flex-col justify-center px-8 sm:px-12 lg:px-24 relative z-10">
                {/* Brand */}
                <div className="mb-12 animate-slide-down">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-2xl transform rotate-6 shadow-lg">
                            💪
                        </div>
                        <h1 className="font-display text-4xl bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                            FITTRACK
                        </h1>
                    </div>
                    <p className="text-slate-400 text-sm tracking-wide uppercase">Track. Train. Transform.</p>
                </div>

                {/* Welcome */}
                <div className="mb-10 animate-slide-down-delay">
                    <h2 className="font-display text-5xl text-white mb-3 tracking-tight">
                        START YOUR JOURNEY
                    </h2>
                    <p className="text-slate-400 text-lg">Create an account and begin transforming today</p>
                </div>

                {/* Form */}
                <form onSubmit={handleRegister} className="space-y-6 max-w-md animate-slide-up">
                    {error && (
                        <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-xl text-sm">
                            {error}
                        </div>
                    )}

                    <div>
                        <label className="block text-slate-300 text-xs font-semibold uppercase tracking-wider mb-2">
                            Email Address
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-3.5 bg-white/5 border-2 border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:bg-white/10 transition-all duration-300 backdrop-blur-sm"
                            placeholder="your@email.com"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-slate-300 text-xs font-semibold uppercase tracking-wider mb-2">
                            Password
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-3.5 bg-white/5 border-2 border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:bg-white/10 transition-all duration-300 backdrop-blur-sm"
                            placeholder="••••••••"
                            required
                        />
                        <div className="flex gap-1 mt-2">
                            <div className={`h-1 flex-1 rounded-full transition-all duration-300 ${strength >= 1 ? 'bg-gradient-to-r from-purple-500 to-pink-500' : 'bg-white/10'}`}></div>
                            <div className={`h-1 flex-1 rounded-full transition-all duration-300 ${strength >= 2 ? 'bg-gradient-to-r from-purple-500 to-pink-500' : 'bg-white/10'}`}></div>
                            <div className={`h-1 flex-1 rounded-full transition-all duration-300 ${strength >= 3 ? 'bg-gradient-to-r from-purple-500 to-pink-500' : 'bg-white/10'}`}></div>
                            <div className={`h-1 flex-1 rounded-full transition-all duration-300 ${strength >= 4 ? 'bg-gradient-to-r from-purple-500 to-pink-500' : 'bg-white/10'}`}></div>
                        </div>
                    </div>

                    <div>
                        <label className="block text-slate-300 text-xs font-semibold uppercase tracking-wider mb-2">
                            Confirm Password
                        </label>
                        <input
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="w-full px-4 py-3.5 bg-white/5 border-2 border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:bg-white/10 transition-all duration-300 backdrop-blur-sm"
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full px-6 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-sm uppercase tracking-wider rounded-xl hover:shadow-2xl hover:shadow-purple-500/50 hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none relative overflow-hidden shimmer-effect"
                    >
                        {loading ? "Creating Account..." : "Create Account"}
                    </button>

                    <div className="flex items-center gap-4 my-5">
                        <div className="flex-1 h-px bg-white/10"></div>
                        <span className="text-slate-500 text-sm">or sign up with</span>
                        <div className="flex-1 h-px bg-white/10"></div>
                    </div>

                    <button
                        type="button"
                        onClick={handleGoogleRegister}
                        disabled={loading}
                        className="w-full px-6 py-4 bg-white/5 border-2 border-white/10 text-white font-semibold rounded-xl hover:bg-white/10 hover:border-white/20 hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed backdrop-blur-sm"
                    >
                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                            <path fill="#EA4335" d="M5.26620003,9.76452941 C6.19878754,6.93863203 8.85444915,4.90909091 12,4.90909091 C13.6909091,4.90909091 15.2181818,5.50909091 16.4181818,6.49090909 L19.9090909,3 C17.7818182,1.14545455 15.0545455,0 12,0 C7.27006974,0 3.1977497,2.69829785 1.23999023,6.65002441 L5.26620003,9.76452941 Z" />
                            <path fill="#34A853" d="M16.0407269,18.0125889 C14.9509167,18.7163016 13.5660892,19.0909091 12,19.0909091 C8.86648613,19.0909091 6.21911939,17.076871 5.27698177,14.2678769 L1.23746264,17.3349879 C3.19279051,21.2936293 7.26500293,24 12,24 C14.9328362,24 17.7353462,22.9573905 19.834192,20.9995801 L16.0407269,18.0125889 Z" />
                            <path fill="#4A90E2" d="M19.834192,20.9995801 C22.0291676,18.9520994 23.4545455,15.903663 23.4545455,12 C23.4545455,11.2909091 23.3454545,10.5818182 23.1818182,9.90909091 L12,9.90909091 L12,14.4545455 L18.4363636,14.4545455 C18.1187732,16.013626 17.2662994,17.2212117 16.0407269,18.0125889 L19.834192,20.9995801 Z" />
                            <path fill="#FBBC05" d="M5.27698177,14.2678769 C5.03832634,13.556323 4.90909091,12.7937589 4.90909091,12 C4.90909091,11.2182781 5.03443647,10.4668121 5.26620003,9.76452941 L1.23999023,6.65002441 C0.43658717,8.26043162 0,10.0753848 0,12 C0,13.9195484 0.444780743,15.7301709 1.23746264,17.3349879 L5.27698177,14.2678769 Z" />
                        </svg>
                        Continue with Google
                    </button>

                    <p className="text-center text-slate-400 text-sm mt-5">
                        Already have an account?{' '}
                        <Link to="/login" className="text-purple-400 font-semibold hover:text-pink-400 transition-colors">
                            Sign in
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    );
}