import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-slate-200 dark:border-slate-800 px-6 md:px-10 py-4 bg-white dark:bg-slate-900">
      
      {/* Left: Logo & Title */}
      <div className="flex items-center gap-3 text-primary">
        <div className="size-8">
          <svg viewBox="0 0 48 48" fill="none">
            <path
              d="M42.4379 44C42.4379 44 36.0744 33.9038 41.1692 24C46.8624 12.9336 42.2078 4 42.2078 4L7.01134 4C7.01134 4 11.6577 12.932 5.96912 23.9969C0.876273 33.9029 7.27094 44 7.27094 44L42.4379 44Z"
              fill="currentColor"
            />
          </svg>
        </div>

        <div className="flex flex-col">
          <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-none tracking-tight">
            Smart Village
          </h2>
          <span className="text-[10px] uppercase tracking-widest font-semibold text-slate-500">
            Grievance Redressal
          </span>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-3">
        {/* Language Switch */}
        <button
          type="button"
          className="flex items-center gap-2 px-4 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-bold border border-transparent hover:border-primary/30 transition-all"
        >
          <span className="material-symbols-outlined text-lg">
            translate
          </span>
          <span className="hidden sm:inline">English / हिन्दी</span>
        </button>

        {/* Profile */}
        <Link
          to="/profile"
          className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold"
        >
          A
        </Link>
      </div>
    </header>
  );
}
