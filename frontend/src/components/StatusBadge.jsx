const statusStyles = {
  Open: "bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-300",
  "In Progress": "bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-300",
  Resolved: "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-300",
  Closed: "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400",
};

const StatusBadge = ({ status }) => (
  <span className={`badge ${statusStyles[status] || statusStyles.Closed}`}>{status}</span>
);

export default StatusBadge;
