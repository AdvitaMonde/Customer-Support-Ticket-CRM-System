import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Doughnut, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import toast from "react-hot-toast";
import { FiInbox, FiClock, FiCheckCircle, FiXCircle, FiPlus } from "react-icons/fi";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";
import PriorityBadge from "../components/PriorityBadge";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";
import useAuth from "../hooks/useAuth";
import { getDashboardStats } from "../services/ticketService";

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const Dashboard = () => {
  const { profile } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const data = await getDashboardStats();
        setStats(data);
      } catch (err) {
        toast.error(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <Loader label="Loading dashboard..." />;
  if (!stats) return <EmptyState title="Unable to load dashboard" />;

  const { total, statusCounts, priorityCounts, recent } = stats;

  const statusChartData = {
    labels: Object.keys(statusCounts),
    datasets: [
      {
        data: Object.values(statusCounts),
        backgroundColor: ["#3b63f7", "#f59e0b", "#10b981", "#94a3b8"],
        borderWidth: 0,
      },
    ],
  };

  const priorityChartData = {
    labels: Object.keys(priorityCounts),
    datasets: [
      {
        label: "Tickets",
        data: Object.values(priorityCounts),
        backgroundColor: ["#94a3b8", "#f59e0b", "#ef4444"],
        borderRadius: 8,
      },
    ],
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Welcome back, {profile?.name?.split(" ")[0]} 👋</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Here's what's happening with {profile?.role === "agent" ? "all" : "your"} tickets today.
          </p>
        </div>
        <Link to="/tickets/new" className="btn-primary">
          <FiPlus /> New Ticket
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard label="Total Tickets" value={total} icon={FiInbox} color="primary" />
        <StatCard label="Open" value={statusCounts.Open} icon={FiInbox} color="blue" />
        <StatCard label="In Progress" value={statusCounts["In Progress"]} icon={FiClock} color="amber" />
        <StatCard label="Resolved" value={statusCounts.Resolved} icon={FiCheckCircle} color="emerald" />
        <StatCard label="Closed" value={statusCounts.Closed} icon={FiXCircle} color="slate" />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="card p-5">
          <h3 className="mb-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Tickets by Status</h3>
          <div className="mx-auto max-w-xs">
            <Doughnut data={statusChartData} options={{ plugins: { legend: { position: "bottom" } } }} />
          </div>
        </div>
        <div className="card p-5">
          <h3 className="mb-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Tickets by Priority</h3>
          <Bar
            data={priorityChartData}
            options={{
              plugins: { legend: { display: false } },
              scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } },
            }}
          />
        </div>
      </div>

      <div className="card p-5">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-600 dark:text-slate-300">Recent Tickets</h3>
          <Link to="/tickets" className="text-sm font-medium text-primary-600 hover:underline">
            View all
          </Link>
        </div>

        {recent.length === 0 ? (
          <EmptyState title="No tickets yet" subtitle="Create your first ticket to get started." />
        ) : (
          <div className="flex flex-col divide-y divide-slate-100 dark:divide-slate-800">
            {recent.map((t) => (
              <Link
                key={t._id}
                to={`/tickets/${t._id}`}
                className="flex flex-col gap-2 py-3.5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">
                    <span className="mr-2 font-mono text-xs text-primary-600">{t.ticketId}</span>
                    {t.subject}
                  </p>
                  <p className="truncate text-xs text-slate-400">{t.customerName} · {t.customerEmail}</p>
                </div>
                <div className="flex items-center gap-2">
                  <PriorityBadge priority={t.priority} />
                  <StatusBadge status={t.status} />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
