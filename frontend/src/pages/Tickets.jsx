import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { FiSearch, FiPlus, FiFilter } from "react-icons/fi";
import TicketRow from "../components/TicketRow";
import TicketCard from "../components/TicketCard";
import SkeletonRow from "../components/SkeletonRow";
import EmptyState from "../components/EmptyState";
import ConfirmDialog from "../components/ConfirmDialog";
import useAuth from "../hooks/useAuth";
import useDebounce from "../hooks/useDebounce";
import { getTickets, deleteTicket } from "../services/ticketService";

const STATUS_OPTIONS = ["Open", "In Progress", "Resolved", "Closed"];
const PRIORITY_OPTIONS = ["Low", "Medium", "High"];
const CATEGORY_OPTIONS = ["Technical", "Billing", "General", "Other"];

const Tickets = () => {
  const { profile } = useAuth();
  const isAgent = profile?.role === "agent";

  const [tickets, setTickets] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const [toDelete, setToDelete] = useState(null);

  const debouncedSearch = useDebounce(search, 400);

  const fetchTickets = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getTickets({
        search: debouncedSearch,
        status,
        priority,
        category,
        sort,
        page,
        limit: 10,
      });
      setTickets(res.data);
      setPagination(res.pagination);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, status, priority, category, sort, page]);

  useEffect(() => {
    fetchTickets();
  }, [fetchTickets]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, status, priority, category, sort]);

  const handleDelete = async () => {
    try {
      await deleteTicket(toDelete._id);
      toast.success(`Ticket ${toDelete.ticketId} deleted`);
      setToDelete(null);
      fetchTickets();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const clearFilters = () => {
    setStatus("");
    setPriority("");
    setCategory("");
    setSort("newest");
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{isAgent ? "All Tickets" : "My Tickets"}</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{pagination.total} tickets found</p>
        </div>
        <Link to="/tickets/new" className="btn-primary">
          <FiPlus /> New Ticket
        </Link>
      </div>

      <div className="card flex flex-col gap-3 p-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <FiSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              className="input-field pl-10"
              placeholder="Search by ticket ID, name, email, or subject..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button
            className="btn-secondary sm:w-auto"
            onClick={() => setShowFilters((s) => !s)}
          >
            <FiFilter /> Filters
          </button>
        </div>

        {showFilters && (
          <div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-3 dark:border-slate-800 sm:grid-cols-4">
            <select className="input-field" value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="">All Statuses</option>
              {STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <select className="input-field" value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option value="">All Priorities</option>
              {PRIORITY_OPTIONS.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
            <select className="input-field" value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="">All Categories</option>
              {CATEGORY_OPTIONS.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <select className="input-field" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
            </select>
            <button onClick={clearFilters} className="col-span-2 text-left text-sm font-medium text-primary-600 hover:underline sm:col-span-4">
              Clear all filters
            </button>
          </div>
        )}
      </div>

      {/* Desktop table */}
      <div className="card hidden overflow-x-auto lg:block">
        <table className="w-full min-w-[900px] text-left">
          <thead>
            <tr className="border-b border-slate-100 text-xs font-semibold uppercase tracking-wide text-slate-400 dark:border-slate-800">
              <th className="px-4 py-3">Ticket ID</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Subject</th>
              <th className="px-4 py-3">Priority</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Created</th>
              <th className="px-4 py-3">Updated</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading
              ? Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)
              : tickets.map((t) => (
                  <TicketRow key={t._id} ticket={t} canDelete={isAgent} onDelete={setToDelete} />
                ))}
          </tbody>
        </table>
        {!loading && tickets.length === 0 && (
          <EmptyState title="No tickets found" subtitle="Try adjusting your search or filters." />
        )}
      </div>

      {/* Mobile cards */}
      <div className="flex flex-col gap-3 lg:hidden">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="card h-32 animate-pulse p-4" />
          ))
        ) : tickets.length === 0 ? (
          <EmptyState title="No tickets found" subtitle="Try adjusting your search or filters." />
        ) : (
          tickets.map((t) => (
            <TicketCard key={t._id} ticket={t} canDelete={isAgent} onDelete={setToDelete} />
          ))
        )}
      </div>

      {pagination.totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <button
            className="btn-secondary px-3 py-2"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            Previous
          </button>
          <span className="text-sm text-slate-500">
            Page {pagination.page} of {pagination.totalPages}
          </span>
          <button
            className="btn-secondary px-3 py-2"
            disabled={page >= pagination.totalPages}
            onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
          >
            Next
          </button>
        </div>
      )}

      <ConfirmDialog
        open={!!toDelete}
        title="Delete this ticket?"
        message={`This will permanently delete ${toDelete?.ticketId} and all its notes. This cannot be undone.`}
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setToDelete(null)}
      />
    </div>
  );
};

export default Tickets;
