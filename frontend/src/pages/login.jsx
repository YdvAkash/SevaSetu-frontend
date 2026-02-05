import React, { useState } from "react";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="bg-slate-50 dark:bg-[#0a0f14] min-h-screen flex flex-col font-display selection:bg-primary/20">
      {/* Header */}
      <header className="flex items-center justify-between border-b border-slate-200/60 dark:border-slate-800 px-6 md:px-10 py-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-3 text-primary">
          <div className="size-10 bg-primary/10 rounded-xl flex items-center justify-center">
            <svg className="size-6" viewBox="0 0 48 48" fill="none">
              <path
                d="M42.4379 44C42.4379 44 36.0744 33.9038 41.1692 24C46.8624 12.9336 42.2078 4 42.2078 4L7.01134 4C7.01134 4 11.6577 12.932 5.96912 23.9969C0.876273 33.9029 7.27094 44 7.27094 44L42.4379 44Z"
                fill="currentColor"
              />
            </svg>
          </div>
          <div>
            <h2 className="text-slate-900 dark:text-white text-lg font-bold tracking-tight leading-none">
              Smart Village
            </h2>
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-slate-500">
              Grievance Redressal
            </span>
          </div>
        </div>

        <button className="flex items-center gap-2 px-4 h-10 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-sm font-semibold hover:bg-primary/10 hover:text-primary transition-all duration-300">
          <span className="material-symbols-outlined text-lg">translate</span>
          <span className="hidden sm:inline">English / हिन्दी</span>
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-4 md:p-8">
        <div className="w-full max-w-[1100px] grid grid-cols-1 lg:grid-cols-2 bg-white dark:bg-slate-900 rounded-[2rem] overflow-hidden shadow-2xl shadow-primary/5 border border-slate-100 dark:border-slate-800">
          
          {/* Left Section: Visual Branding */}
          <div className="hidden lg:flex flex-col items-center justify-center p-16 bg-gradient-to-br from-primary/5 to-transparent relative overflow-hidden border-r border-slate-100 dark:border-slate-800">
            {/* Decorative pattern */}
            <div className="absolute inset-0 opacity-[0.15] pointer-events-none" 
                 style={{ backgroundImage: 'radial-gradient(#137fec 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }}>
            </div>

            <div className="relative z-10 text-center">
              <div className="relative inline-block mb-10">
                <div className="absolute -inset-4 bg-primary/20 blur-3xl rounded-full"></div>
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDV9_WWmexy_Ag_zEvfTkWYXYsnzSEnI-KnSF2OZvf_GR3bI4h5DfTmC2O-NAgNjMxuvMiJdafTUrPsYruF_RwfGB4fCIS-IiR1lVQMaXvPaS2ohRPw5DVTCrGMK15mIund4xKcBWNDPmpahPEYk6QYBb2ZJBcrvkYmfllrF6dS6m3rDTKYzY9y4QtPe4n0N4m4gZ7ShceZbs4IbRkz64ne8Rmmyn4CCqawk7JzSDF1Ei37-V3MPpcy-5vM1wagsxyLMn3tb8tV_s"
                  alt="Smart Village Illustration"
                  className="relative rounded-3xl shadow-2xl w-full max-w-[320px] h-64 object-cover border-4 border-white dark:border-slate-800"
                />
              </div>

              <h2 className="text-4xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">
                Empowering <span className="text-primary">Communities</span>
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed max-w-sm mx-auto">
                A unified platform for transparent governance, quick grievance
                disposal, and digital transformation of village life.
              </p>

              <div className="mt-12 inline-flex items-center gap-3 px-5 py-2.5 bg-white/80 dark:bg-slate-800/80 backdrop-blur shadow-sm rounded-full border border-slate-100 dark:border-slate-700">
                <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
                <span className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Secure Govt. Portal</span>
              </div>
            </div>
          </div>

          {/* Right Section: Form */}
          <div className="p-8 md:p-16 flex flex-col justify-center">
            <div className="mb-10">
              <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-3">Welcome Back</h1>
              <p className="text-slate-500 dark:text-slate-400 font-medium">
                Enter your credentials to access the village dashboard.
              </p>
            </div>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              {/* Username Input */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">
                  Email or Mobile Number
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary transition-colors">
                    <span className="material-symbols-outlined">person</span>
                  </div>
                  <input
                    type="text"
                    placeholder="e.g. 9876543210"
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all dark:text-white"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="space-y-2">
                <div className="flex justify-between items-center ml-1">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Password</label>
                  <button className="text-xs font-bold text-primary hover:underline">Forgot Password?</button>
                </div>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary transition-colors">
                    <span className="material-symbols-outlined">lock</span>
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className="w-full pl-12 pr-12 py-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all dark:text-white"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-primary transition-colors"
                  >
                    <span className="material-symbols-outlined">
                      {showPassword ? "visibility_off" : "visibility"}
                    </span>
                  </button>
                </div>
              </div>

              {/* Remember Me */}
              <div className="flex items-center gap-3 px-1">
                <input 
                  type="checkbox" 
                  id="remember" 
                  className="size-5 rounded-md border-slate-300 text-primary focus:ring-primary transition-all cursor-pointer" 
                />
                <label htmlFor="remember" className="text-sm font-medium text-slate-600 dark:text-slate-400 cursor-pointer select-none">
                  Stay logged in for 30 days
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-primary text-white py-4 rounded-2xl font-bold shadow-xl shadow-primary/20 hover:bg-primary/90 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center justify-center gap-2 group"
              >
                Sign In to Dashboard
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </button>
            </form>

            <div className="mt-10 pt-8 border-t border-slate-100 dark:border-slate-800">
              <p className="text-center text-slate-500 dark:text-slate-400 font-medium">
                Don’t have an account?
                <button className="text-primary font-black ml-2 hover:underline decoration-2 underline-offset-4">
                  Register for Village ID
                </button>
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="p-8 text-center">
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-slate-400 dark:text-slate-600 text-sm font-medium">
          <p>© 2024 Digital India – Smart Village Initiative</p>
          <span className="hidden md:block size-1 bg-slate-300 dark:bg-slate-800 rounded-full"></span>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
            <a href="#" className="hover:text-primary transition-colors">Help Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Login;