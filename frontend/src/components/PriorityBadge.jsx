const priorityStyles = {
  Low: "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400",
  Medium: "bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-300",
  High: "bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-300",
};

const PriorityBadge = ({ priority }) => (
  <span className={`badge ${priorityStyles[priority] || priorityStyles.Low}`}>{priority}</span>
);

export default PriorityBadge;
