import { useState } from "react";
import StatCard from "../../components/cards/StatCard";

const MOCK_COMPLAINTS = [
  {
    id: "CMP001",
    title: "Water Supply Issue",
    category: "Water",
    status: "Pending",
    priority: "High",
    village: "Rampur",
    date: "12 Feb 2026",
  },
  {
    id: "CMP002",
    title: "Street Light Not Working",
    category: "Electricity",
    status: "Resolved",
    priority: "Medium",
    village: "Lakshmanpur",
    date: "10 Feb 2026",
  },
  {
    id: "CMP003",
    title: "Road Damage After Rain",
    category: "Infrastructure",
    status: "In Progress",
    priority: "High",
    village: "Rampur",
    date: "08 Feb 2026",
  },
];

export default function Complaints() {
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredComplaints =
    statusFilter === "All"
      ? MOCK_COMPLAINTS
      : MOCK_COMPLAINTS.filter(c => c.status === statusFilter);

  return (
    <div className="space-y-8">

      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Complaints Management
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
          Review, track, and resolve village complaints
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Complaints"
          value="124"
          icon="report_problem"
          color="primary"
        />
        <StatCard
          title="Pending"
          value="31"
          icon="hourglass_empty"
          color="yellow"
        />
        <StatCard
          title="In Progress"
          value="18"
          icon="sync"
          color="blue"
        />
        <StatCard
          title="Resolved"
          value="75"
          icon="check_circle"
          color="green"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4">
        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
          className="h-11 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 text-sm"
        >
          <option>All</option>
          <option>Pending</option>
          <option>In Progress</option>
          <option>Resolved</option>
        </select>
      </div>

      {/* Complaints Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500 uppercase text-xs">
            <tr>
              <th className="px-6 py-4 text-left">ID</th>
              <th className="px-6 py-4 text-left">Title</th>
              <th className="px-6 py-4 text-left">Category</th>
              <th className="px-6 py-4 text-left">Village</th>
              <th className="px-6 py-4 text-left">Priority</th>
              <th className="px-6 py-4 text-left">Status</th>
              <th className="px-6 py-4 text-left">Date</th>
              <th className="px-6 py-4 text-right">Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredComplaints.map(complaint => (
              <tr
                key={complaint.id}
                className="border-t border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
              >
                <td className="px-6 py-4 font-semibold">
                  {complaint.id}
                </td>

                <td className="px-6 py-4">
                  {complaint.title}
                </td>

                <td className="px-6 py-4">
                  {complaint.category}
                </td>

                <td className="px-6 py-4">
                  {complaint.village}
                </td>

                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold
                      ${
                        complaint.priority === "High"
                          ? "bg-red-100 text-red-700"
                          : "bg-yellow-100 text-yellow-700"
                      }
                    `}
                  >
                    {complaint.priority}
                  </span>
                </td>

                <td className="px-6 py-4">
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
                </td>

                <td className="px-6 py-4">
                  {complaint.date}
                </td>

                <td className="px-6 py-4 text-right">
                  <button className="text-primary font-semibold hover:underline">
                    View
                  </button>
                </td>
              </tr>
            ))}

            {filteredComplaints.length === 0 && (
              <tr>
                <td
                  colSpan="8"
                  className="text-center py-10 text-slate-400"
                >
                  No complaints found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
