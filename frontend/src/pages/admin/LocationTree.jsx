import { useState } from "react";

/**
 * Mock hierarchical data
 * Later replace this with API data
 */
const LOCATION_DATA = [
  {
    id: 1,
    name: "Uttar Pradesh",
    type: "State",
    children: [
      {
        id: 2,
        name: "Lucknow",
        type: "District",
        children: [
          {
            id: 3,
            name: "Bakshi Ka Talab",
            type: "Block",
            children: [
              {
                id: 4,
                name: "Rampur",
                type: "Village",
              },
              {
                id: 5,
                name: "Lakshmanpur",
                type: "Village",
              },
            ],
          },
        ],
      },
    ],
  },
];

/**
 * Recursive Tree Node Component
 */
function TreeNode({ node }) {
  const [open, setOpen] = useState(false);
  const hasChildren = node.children && node.children.length > 0;

  return (
    <div className="ml-4 mt-2">
      <div
        className="flex items-center gap-2 cursor-pointer select-none"
        onClick={() => setOpen(!open)}
      >
        {hasChildren && (
          <span className="material-symbols-outlined text-sm">
            {open ? "expand_more" : "chevron_right"}
          </span>
        )}

        <span className="material-symbols-outlined text-primary">
          {node.type === "State"
            ? "map"
            : node.type === "District"
            ? "location_city"
            : node.type === "Block"
            ? "domain"
            : "home"}
        </span>

        <span className="font-semibold text-slate-800 dark:text-slate-200">
          {node.name}
        </span>

        <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500">
          {node.type}
        </span>
      </div>

      {/* Children */}
      {open &&
        hasChildren &&
        node.children.map(child => (
          <TreeNode key={child.id} node={child} />
        ))}
    </div>
  );
}

export default function LocationTree() {
  return (
    <div className="space-y-8 max-w-4xl">

      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Location Hierarchy
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Manage State → District → Block → Village structure
        </p>
      </div>

      {/* Tree Container */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm">
        {LOCATION_DATA.map(node => (
          <TreeNode key={node.id} node={node} />
        ))}
      </div>

      {/* Actions */}
      <div className="flex gap-4">
        <button className="px-5 py-2 rounded-lg bg-primary text-white font-bold hover:bg-primary/90">
          Add Location
        </button>
        <button className="px-5 py-2 rounded-lg border border-slate-300 dark:border-slate-700">
          Import CSV
        </button>
      </div>
    </div>
  );
}
