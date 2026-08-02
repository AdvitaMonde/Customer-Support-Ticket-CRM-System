const Loader = ({ full = false, label = "Loading..." }) => (
  <div
    className={
      full
        ? "flex h-screen w-full flex-col items-center justify-center gap-3 bg-slate-50 dark:bg-slate-950"
        : "flex items-center justify-center gap-3 py-16"
    }
  >
    <div className="h-9 w-9 animate-spin rounded-full border-4 border-primary-200 border-t-primary-600" />
    <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
  </div>
);

export default Loader;
