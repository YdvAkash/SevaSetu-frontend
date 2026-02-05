import { Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-background-light dark:bg-background-dark font-display">
      
      {/* Main Auth Content */}
      <main className="flex-1 flex items-center justify-center p-4 md:p-8">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="p-6 text-center text-sm text-slate-400">
        © {new Date().getFullYear()} Digital India – Smart Village Initiative
      </footer>
    </div>
  );
}
