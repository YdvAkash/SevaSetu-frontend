import StatCard from "../../components/cards/StatCard";
import AnnouncementCard from "../../components/cards/AnnouncementCard";

export default function Dashboard() {
  return (
    <div className="space-y-10">

      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Admin Dashboard
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Overview of village grievances, users, and announcements
        </p>
      </div>

      {/* Stats Section */}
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
          title="Resolved"
          value="75"
          icon="check_circle"
          color="green"
        />
        <StatCard
          title="Active Users"
          value="412"
          icon="groups"
          color="blue"
        />
      </div>

      {/* Recent Complaints Overview */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Complaint Summary
          </h2>
          <button className="text-primary font-semibold hover:underline">
            View All
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800">
            <p className="text-sm text-slate-500">Water Issues</p>
            <p className="text-2xl font-bold mt-1">38</p>
          </div>
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800">
            <p className="text-sm text-slate-500">Electricity</p>
            <p className="text-2xl font-bold mt-1">27</p>
          </div>
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800">
            <p className="text-sm text-slate-500">Infrastructure</p>
            <p className="text-2xl font-bold mt-1">59</p>
          </div>
        </div>
      </div>

      {/* Announcements */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Recent Announcements
          </h2>
          <button className="text-primary font-semibold hover:underline">
            Create New
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AnnouncementCard
            title="Water Supply Maintenance"
            message="Water supply will be unavailable from 10 AM to 2 PM due to scheduled maintenance."
            date="12 Feb 2026"
            priority="important"
          />

          <AnnouncementCard
            title="Gram Sabha Meeting"
            message="All villagers are requested to attend the Gram Sabha meeting this Sunday at 11 AM."
            date="10 Feb 2026"
            priority="normal"
          />
        </div>
      </div>
    </div>
  );
}
