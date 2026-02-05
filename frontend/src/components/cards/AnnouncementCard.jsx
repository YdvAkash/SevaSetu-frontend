export default function AnnouncementCard({
  title,
  message,
  date,
  author = "Village Administration",
  priority = "normal", // normal | important | urgent
}) {
  const priorityStyles = {
    normal: "bg-slate-100 text-slate-700",
    important: "bg-yellow-100 text-yellow-800",
    urgent: "bg-red-100 text-red-700",
  };

  const priorityIcon = {
    normal: "campaign",
    important: "error",
    urgent: "warning",
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm p-6 space-y-4">
      
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            {title}
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            {author} • {date}
          </p>
        </div>

        <span
          className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${priorityStyles[priority]}`}
        >
          <span className="material-symbols-outlined text-sm">
            {priorityIcon[priority]}
          </span>
          {priority.toUpperCase()}
        </span>
      </div>

      {/* Message */}
      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
        {message}
      </p>

      {/* Actions */}
      <div className="flex items-center justify-end gap-4 pt-2">
        <button className="text-sm font-semibold text-primary hover:underline">
          View Details
        </button>
      </div>
    </div>
  );
}
