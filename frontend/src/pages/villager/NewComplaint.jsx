import { useState } from "react";

export default function NewComplaint() {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    priority: "Medium",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    // 🔌 Replace with API call later
    console.log("New Complaint Submitted:", formData);

    alert("Complaint submitted successfully!");

    setFormData({
      title: "",
      category: "",
      description: "",
      priority: "Medium",
    });
  }

  return (
    <div className="max-w-4xl space-y-8">

      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Raise New Complaint
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Submit your grievance to village authorities
        </p>
      </div>

      {/* Complaint Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm p-8 space-y-6"
      >

        {/* Complaint Title */}
        <div className="space-y-2">
          <label className="text-sm font-semibold">
            Complaint Title
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            placeholder="e.g. Water supply problem"
            className="w-full h-12 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 focus:ring-primary focus:border-primary"
          />
        </div>

        {/* Category */}
        <div className="space-y-2">
          <label className="text-sm font-semibold">
            Category
          </label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
            className="w-full h-12 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4"
          >
            <option value="">Select category</option>
            <option value="Water">Water</option>
            <option value="Electricity">Electricity</option>
            <option value="Road">Road / Infrastructure</option>
            <option value="Sanitation">Sanitation</option>
            <option value="Health">Health</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* Priority */}
        <div className="space-y-2">
          <label className="text-sm font-semibold">
            Priority
          </label>
          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            className="w-full h-12 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4"
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>

        {/* Description */}
        <div className="space-y-2">
          <label className="text-sm font-semibold">
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            rows={5}
            placeholder="Describe the issue in detail..."
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-3 resize-none focus:ring-primary focus:border-primary"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-4 pt-4">
          <button
            type="reset"
            onClick={() =>
              setFormData({
                title: "",
                category: "",
                description: "",
                priority: "Medium",
              })
            }
            className="px-6 py-2 rounded-lg border border-slate-300 dark:border-slate-700"
          >
            Clear
          </button>

          <button
            type="submit"
            className="px-6 py-3 rounded-lg bg-primary text-white font-bold hover:bg-primary/90 transition"
          >
            Submit Complaint
          </button>
        </div>
      </form>
    </div>
  );
}
