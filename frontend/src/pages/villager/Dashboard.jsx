import { Link } from "react-router-dom";
import StatCard from "../../components/cards/StatCard";

const MOCK_COMPLAINTS = [
  {
    id: "CMP-1001",
    title: "Water supply issue",
    status: "Pending",
    date: "12 Feb 2026",
  },
  {
    id: "CMP-1002",
    title: "Street light not working",
    status: "In Progress",
    date: "10 Feb 2026",
  },
  {
    id: "CMP-1003",
    title: "Road damage",
    status: "Resolved",
    date: "05 Feb 2026",
  },
];

export default function Dashboard() {
  return (
    <div className="space-y-10 max-w-6xl">

      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Villager Dashboard
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Track and manage your complaints
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Complaints"
          value="6"
          icon="report_problem"
          color="primary"
        />
        <StatCard
          title="Pending"
          value="2"
          icon="hourglass_empty"
          color="yellow"
        />
        <StatCard
          title="In Progress"
          value="1"
          icon="sync"
          color="blue"
        />
        <StatCard
          title="Resolved"
          value="3"
          icon="check_circle"
          color="green"
        />
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-4">
        <Link
          to="/complaint/new"
          className="px-6 py-3 rounded-lg bg-primary text-white font-bold hover:bg-primary/90 transition"
        >
          Raise New Complaint
        </Link>

        <Link
          to="/complaints"
          className="px-6 py-3 rounded-lg border border-slate-300 dark:border-slate-700"
        >
          View All Complaints
        </Link>
      </div>

      {/* Recent Complaints */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
          Recent Complaints
        </h2>

        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {MOCK_COMPLAINTS.map(complaint => (
            <Link
              key={complaint.id}
              to={`/complaint/${complaint.id}`}
              className="block py-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition px-2 rounded-lg"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-slate-800 dark:text-slate-200">
                    {complaint.title}
                  </p>
                  <p className="text-xs text-slate-500">
                    {complaint.date}
                  </p>
                </div>

                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold
                    ${
                      complaint.status === "Resolved"
                        ? "bg-green-100 text-green-700"
                        : complaint.status === "In Progress"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-yellow-100 text-yellow-700"
                    }
                  `}
                >
                  {complaint.status}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
