import { useState } from "react";

export default function CreateAnnouncement() {
  const [form, setForm] = useState({
    title: "",
    message: "",
    priority: "normal",
    audience: "all",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    // 🔌 API call will go here
    console.log("Announcement Data:", form);

    alert("Announcement published successfully!");
    setForm({
      title: "",
      message: "",
      priority: "normal",
      audience: "all",
    });
  }

  return (
    <div className="space-y-8 max-w-3xl">

      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Create Announcement
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Publish important updates for villagers and staff
        </p>
      </div>

      {/* Form Card */}
      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm p-8 space-y-6"
      >

        {/* Title */}
        <div className="space-y-2">
          <label className="text-sm font-semibold">
            Announcement Title
          </label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            required
            placeholder="e.g. Water Supply Maintenance"
            className="w-full h-12 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 focus:ring-primary focus:border-primary"
          />
        </div>

        {/* Message */}
        <div className="space-y-2">
          <label className="text-sm font-semibold">
            Message
          </label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            required
            rows={6}
            placeholder="Write announcement details here..."
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-3 focus:ring-primary focus:border-primary resize-none"
          />
        </div>

        {/* Priority & Audience */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold">
              Priority Level
            </label>
            <select
              name="priority"
              value={form.priority}
              onChange={handleChange}
              className="w-full h-12 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4"
            >
              <option value="normal">Normal</option>
              <option value="important">Important</option>
              <option value="urgent">Urgent</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold">
              Target Audience
            </label>
            <select
              name="audience"
              value={form.audience}
              onChange={handleChange}
              className="w-full h-12 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4"
            >
              <option value="all">All Users</option>
              <option value="villagers">Villagers</option>
              <option value="staff">Village Staff</option>
            </select>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-4 pt-4">
          <button
            type="reset"
            onClick={() =>
              setForm({
                title: "",
                message: "",
                priority: "normal",
                audience: "all",
              })
            }
            className="px-6 py-2 rounded-lg text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            Clear
          </button>

          <button
            type="submit"
            className="px-6 py-3 rounded-lg bg-primary text-white font-bold hover:bg-primary/90 transition"
          >
            Publish Announcement
          </button>
        </div>
      </form>
    </div>
  );
}
