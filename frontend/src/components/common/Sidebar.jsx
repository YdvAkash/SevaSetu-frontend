import { NavLink } from "react-router-dom";

const MENU_ITEMS = [
  {
    label: "Dashboard",
    icon: "dashboard",
    path: "/admin",
  },
  {
    label: "Complaints",
    icon: "report_problem",
    path: "/admin/complaints",
  },
  {
    label: "Locations",
    icon: "map",
    path: "/admin/location",
  },
  {
    label: "Announcements",
    icon: "campaign",
    path: "/admin/announcement",
  },
  {
    label: "Users",
    icon: "groups",
    path: "/admin/users",
  },
];

export default function Sidebar() {
  return (
    <aside className="w-72 min-h-screen bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col">
      
      {/* Top Brand */}
      <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-800">
        <h2 className="text-lg font-extrabold text-primary">
          Smart Village
        </h2>
        <p className="text-xs uppercase tracking-widest text-slate-500">
          Admin Panel
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-4 space-y-1">
        {MENU_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-all ${
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`
            }
          >
            <span className="material-symbols-outlined text-xl">
              {item.icon}
            </span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Bottom User Info */}
      <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold">
            A
          </div>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Admin
            </p>
            <p className="text-xs text-slate-500">
              Village Authority
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
