import { useParams } from "react-router-dom";
import StatCard from "../../components/cards/StatCard";

const MOCK_COMPLAINT = {
  id: "CMP-1024",
  title: "Water Supply Issue",
  category: "Water",
  status: "In Progress",
  priority: "High",
  submittedOn: "10 Feb 2026",
  description:
    "Water supply has been irregular for the past 3 days in our village. Please resolve this issue urgently.",
  updates: [
    {
      id: 1,
      date: "10 Feb 2026",
      by: "Villager",
      message: "Complaint registered successfully.",
    },
    {
      id: 2,
      date: "11 Feb 2026",
      by: "Admin",
      message: "Complaint has been assigned to the water department.",
    },
    {
      id: 3,
      date: "12 Feb 2026",
      by: "Admin",
      message: "Repair work is in progress. Expected resolution by tomorrow.",
    },
  ],
};

export default function ComplaintDetails() {
  const { id } = useParams(); // later use this id for API

  const statusColor =
    MOCK_COMPLAINT.status === "Resolved"
      ? "green"
      : MOCK_COMPLAINT.status === "In Progress"
      ? "blue"
      : "yellow";

  return (
    <div className="space-y-10 max-w-5xl">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Complaint Details
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Complaint ID: <span className="font-semibold">{id}</span>
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <StatCard
          title="Status"
          value={MOCK_COMPLAINT.status}
          icon="sync"
          color={statusColor}
        />
        <StatCard
          title="Priority"
          value={MOCK_COMPLAINT.priority}
          icon="warning"
          color="red"
        />
        <StatCard
          title="Category"
          value={MOCK_COMPLAINT.category}
          icon="category"
          color="primary"
        />
      </div>

      {/* Complaint Info */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          {MOCK_COMPLAINT.title}
        </h2>

        <p className="text-sm text-slate-500">
          Submitted on {MOCK_COMPLAINT.submittedOn}
        </p>

        <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
          {MOCK_COMPLAINT.description}
        </p>
      </div>

      {/* Timeline */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-6">
          Complaint Timeline
        </h2>

        <div className="space-y-6">
          {MOCK_COMPLAINT.updates.map((update, index) => (
            <div key={update.id} className="flex gap-4">
              {/* Timeline Indicator */}
              <div className="flex flex-col items-center">
                <div
                  className={`w-3 h-3 rounded-full ${
                    update.by === "Admin"
                      ? "bg-primary"
                      : "bg-slate-400"
                  }`}
                />
                {index !== MOCK_COMPLAINT.updates.length - 1 && (
                  <div className="flex-1 w-px bg-slate-300 dark:bg-slate-700 mt-1" />
                )}
              </div>

              {/* Content */}
              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {update.by}
                </p>
                <p className="text-xs text-slate-500">
                  {update.date}
                </p>
                <p className="mt-1 text-slate-700 dark:text-slate-300">
                  {update.message}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-4">
        <button className="px-6 py-2 rounded-lg border border-slate-300 dark:border-slate-700">
          Raise Follow-up
        </button>

        <button className="px-6 py-2 rounded-lg bg-primary text-white font-bold hover:bg-primary/90">
          Download Receipt
        </button>
      </div>
    </div>
  );
}
