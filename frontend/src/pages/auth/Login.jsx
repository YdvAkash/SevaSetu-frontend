import LoginForm from "../../components/forms/LoginForm";

export default function Login() {
  function handleLogin(formData) {
    // 🔌 Replace with real API call
    console.log("Login submitted:", formData);

    // Example:
    // await axios.post("/api/auth/login", formData)
    // .then(res => navigate("/dashboard"))
  }

  return (
    <div className="w-full max-w-[1100px] grid grid-cols-1 lg:grid-cols-2 bg-white dark:bg-slate-900 rounded-xl overflow-hidden shadow-2xl shadow-primary/5">

      {/* Left: Branding / Illustration */}
      <div className="hidden lg:flex flex-col justify-center items-center p-12 bg-primary/5 dark:bg-primary/10 border-r border-slate-100 dark:border-slate-800 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(#137fec 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />

        <div className="relative z-10 text-center">
          <div className="w-full max-w-[400px] mb-8 rounded-2xl overflow-hidden shadow-lg border-4 border-white dark:border-slate-800">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDV9_WWmexy_Ag_zEvfTkWYXYsnzSEnI-KnSF2OZvf_GR3bI4h5DfTmC2O-NAgNjMxuvMiJdafTUrPsYruF_RwfGB4fCIS-IiR1lVQMaXvPaS2ohRPw5DVTCrGMK15mIund4xKcBWNDPmpahPEYk6QYBb2ZJBcrvkYmfllrF6dS6m3rDTKYzY9y4QtPe4n0N4m4gZ7ShceZbs4IbRkz64ne8Rmmyn4CCqawk7JzSDF1Ei37-V3MPpcy-5vM1wagsxyLMn3tb8tV_s"
              alt="Smart Village"
              className="w-full h-64 object-cover"
            />
          </div>

          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-4">
            Empowering Communities
          </h2>

          <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed max-w-sm mx-auto">
            A unified platform for transparent governance, quick grievance
            disposal, and digital transformation of village life.
          </p>
        </div>

        {/* Trust Badge */}
        <div className="mt-12 flex items-center gap-4 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm p-4 rounded-xl border border-slate-200 dark:border-slate-700">
          <div className="size-10 bg-green-500 rounded-full flex items-center justify-center text-white">
            <span className="material-symbols-outlined">verified_user</span>
          </div>
          <div className="text-left">
            <p className="text-xs font-bold text-slate-400 uppercase">
              Government Initiative
            </p>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              Secure & Encrypted Portal
            </p>
          </div>
        </div>
      </div>

      {/* Right: Login Form */}
      <div className="p-8 md:p-16 flex flex-col justify-center">
        <div className="mb-10 text-center lg:text-left">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
            Welcome Back
          </h1>
          <p className="text-slate-500 dark:text-slate-400">
            Please enter your credentials to access the village dashboard.
          </p>
        </div>

        <LoginForm onSubmit={handleLogin} />

        <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800 text-center">
          <p className="text-slate-600 dark:text-slate-400">
            Don&apos;t have an account?
            <a
              href="/register"
              className="text-primary font-bold hover:underline ml-1"
            >
              Register for Village ID
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
