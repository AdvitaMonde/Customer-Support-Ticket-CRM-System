import { FiInbox } from "react-icons/fi";

const EmptyState = ({ title = "Nothing here yet", subtitle = "", action = null }) => (
  <div className="flex flex-col items-center justify-center gap-3 py-20 text-center">
    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-50 text-primary-500 dark:bg-primary-900/30">
      <FiInbox size={28} />
    </div>
    <h3 className="text-base font-semibold text-slate-700 dark:text-slate-200">{title}</h3>
    {subtitle && <p className="max-w-sm text-sm text-slate-400">{subtitle}</p>}
    {action}
  </div>
);

export default EmptyState;
