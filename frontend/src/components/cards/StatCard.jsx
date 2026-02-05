export default function StatCard({
  title,
  value,
  icon,
  subtitle,
  color = "primary", // primary | green | yellow | red | blue
}) {
  const colorMap = {
    primary: {
      bg: "bg-primary/10",
      text: "text-primary",
    },
    green: {
      bg: "bg-green-100",
      text: "text-green-600",
    },
    yellow: {
      bg: "bg-yellow-100",
      text: "text-yellow-600",
    },
    red: {
      bg: "bg-red-100",
      text: "text-red-600",
    },
    blue: {
      bg: "bg-blue-100",
      text: "text-blue-600",
    },
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm p-6 flex items-start justify-between gap-4">
      
      {/* Left Content */}
      <div>
        <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">
          {title}
        </p>

        <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-2">
          {value}
        </h3>

        {subtitle && (
          <p className="text-xs text-slate-400 mt-1">
            {subtitle}
          </p>
        )}
      </div>

      {/* Icon */}
      <div
        className={`w-12 h-12 rounded-lg flex items-center justify-center ${colorMap[color].bg}`}
      >
        <span
          className={`material-symbols-outlined text-2xl ${colorMap[color].text}`}
        >
          {icon}
        </span>
      </div>
    </div>
  );
}
