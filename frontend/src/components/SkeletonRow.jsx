const SkeletonRow = () => (
  <tr className="animate-pulse border-b border-slate-100 dark:border-slate-800">
    {Array.from({ length: 8 }).map((_, i) => (
      <td key={i} className="px-4 py-4">
        <div className="h-3.5 rounded bg-slate-200 dark:bg-slate-800" />
      </td>
    ))}
  </tr>
);

export default SkeletonRow;
