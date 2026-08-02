import { NavLink } from "react-router-dom";
import { FiGrid, FiList, FiPlusCircle, FiUser, FiX } from "react-icons/fi";
import useAuth from "../hooks/useAuth";

const links = [
  { to: "/dashboard", label: "Dashboard", icon: FiGrid },
  { to: "/tickets", label: "Tickets", icon: FiList },
  { to: "/tickets/new", label: "New Ticket", icon: FiPlusCircle },
  { to: "/profile", label: "Profile", icon: FiUser },
];

const Sidebar = ({ open, onClose }) => {
  const { profile } = useAuth();

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 transform border-r border-slate-100 bg-white p-5 transition-transform duration-300 dark:border-slate-800 dark:bg-slate-950 lg:static lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 text-sm font-bold text-white">
              SD
            </div>
            <span className="text-lg font-bold tracking-tight">SupportDesk</span>
          </div>
          <button className="rounded-lg p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden" onClick={onClose}>
            <FiX size={18} />
          </button>
        </div>

        <nav className="flex flex-col gap-1">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/dashboard"}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-primary-50 text-primary-600 dark:bg-primary-900/30 dark:text-primary-300"
                    : "text-slate-500 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-900"
                }`
              }
            >
              <Icon size={17} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="absolute bottom-5 left-5 right-5 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 p-4 text-white">
          <p className="text-xs font-medium uppercase tracking-wide text-primary-100">Signed in as</p>
          <p className="mt-1 truncate text-sm font-semibold capitalize">{profile?.role || "customer"}</p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
