import { motion } from "framer-motion";

const StatCard = ({ label, value, icon: Icon, color = "primary" }) => {
  const colorMap = {
    primary: "from-primary-500 to-primary-700",
    blue: "from-blue-400 to-blue-600",
    amber: "from-amber-400 to-amber-600",
    emerald: "from-emerald-400 to-emerald-600",
    slate: "from-slate-400 to-slate-600",
  };

  return (
    <motion.div
      whileHover={{ y: -3 }}
      className="card flex items-center justify-between p-5"
    >
      <div>
        <p className="text-sm font-medium text-slate-400">{label}</p>
        <p className="mt-1 text-2xl font-bold tracking-tight">{value}</p>
      </div>
      <div className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${colorMap[color]} text-white shadow-soft`}>
        <Icon size={20} />
      </div>
    </motion.div>
  );
};

export default StatCard;
