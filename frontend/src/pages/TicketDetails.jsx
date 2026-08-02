import { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { FiArrowLeft, FiMail, FiUser, FiTag, FiClock, FiPrinter, FiTrash2 } from "react-icons/fi";
import StatusBadge from "../components/StatusBadge";
import PriorityBadge from "../components/PriorityBadge";
import Loader from "../components/Loader";
import ConfirmDialog from "../components/ConfirmDialog";
import useAuth from "../hooks/useAuth";
import {
  getTicketById,
  updateTicket,
  addNote,
  deleteTicket,
} from "../services/ticketService";
import { fetchAgents } from "../services/authService";

const STATUS_FLOW = ["Open", "In Progress", "Resolved", "Closed"];

const formatDateTime = (d) =>
  new Date(d).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

const TicketDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { profile } = useAuth();
  const isAgent = profile?.role === "agent";

  const [ticket, setTicket] = useState(null);
  const [notes, setNotes] = useState([]);
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [noteText, setNoteText] = useState("");
  const [savingNote, setSavingNote] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getTicketById(id);
      setTicket(data.ticket);
      setNotes(data.notes);
    } catch (err) {
      toast.error(err.message);
      navigate("/tickets");
    } finally {
      setLoading(false);
    }
  }, [id, navigate]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    if (isAgent) {
      fetchAgents().then(setAgents).catch(() => {});
    }
  }, [isAgent]);

  const handleFieldUpdate = async (field, value) => {
    try {
      const updated = await updateTicket(id, { [field]: value });
      setTicket(updated);
      toast.success("Ticket updated");
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    setSavingNote(true);
    try {
      const note = await addNote(id, noteText.trim());
      setNotes((prev) => [...prev, note]);
      setNoteText("");
      toast.success("Note added");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSavingNote(false);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteTicket(id);
      toast.success("Ticket deleted");
      navigate("/tickets");
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (loading) return <Loader label="Loading ticket..." />;
  if (!ticket) return null;

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-5 print:max-w-full">
      <div className="flex items-center justify-between print:hidden">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-primary-600"
        >
          <FiArrowLeft size={15} /> Back
        </button>
        <div className="flex gap-2">
          <button onClick={() => window.print()} className="btn-secondary px-3 py-2">
            <FiPrinter size={15} /> Print
          </button>
          {isAgent && (
            <button onClick={() => setConfirmDelete(true)} className="btn-danger px-3 py-2">
              <FiTrash2 size={15} /> Delete
            </button>
          )}
        </div>
      </div>

      <div className="card p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="font-mono text-xs font-semibold text-primary-600">{ticket.ticketId}</p>
            <h1 className="mt-1 text-xl font-bold">{ticket.subject}</h1>
          </div>
          <div className="flex gap-2">
            <PriorityBadge priority={ticket.priority} />
            <StatusBadge status={ticket.status} />
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 border-y border-slate-100 py-5 text-sm dark:border-slate-800 sm:grid-cols-2">
          <div className="flex items-center gap-2 text-slate-500">
            <FiUser size={15} /> {ticket.customerName}
          </div>
          <div className="flex items-center gap-2 text-slate-500">
            <FiMail size={15} /> {ticket.customerEmail}
          </div>
          <div className="flex items-center gap-2 text-slate-500">
            <FiTag size={15} /> {ticket.category}
          </div>
          <div className="flex items-center gap-2 text-slate-500">
            <FiClock size={15} /> Created {formatDateTime(ticket.createdAt)}
          </div>
        </div>

        <div className="mt-5">
          <h3 className="mb-2 text-sm font-semibold text-slate-600 dark:text-slate-300">Description</h3>
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {ticket.description}
          </p>
        </div>

        {isAgent && (
          <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-100 pt-5 dark:border-slate-800 sm:grid-cols-3 print:hidden">
            <div>
              <label className="label">Status</label>
              <select
                className="input-field"
                value={ticket.status}
                onChange={(e) => handleFieldUpdate("status", e.target.value)}
              >
                {STATUS_FLOW.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label">Priority</label>
              <select
                className="input-field"
                value={ticket.priority}
                onChange={(e) => handleFieldUpdate("priority", e.target.value)}
              >
                {["Low", "Medium", "High"].map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label">Assign To</label>
              <select
                className="input-field"
                value={ticket.assignedTo?._id || ""}
                onChange={(e) => handleFieldUpdate("assignedTo", e.target.value)}
              >
                <option value="">Unassigned</option>
                {agents.map((a) => (
                  <option key={a._id} value={a._id}>{a.name}</option>
                ))}
              </select>
            </div>
          </div>
        )}
      </div>

      <div className="card p-6 sm:p-8 print:hidden">
        <h3 className="mb-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Notes Timeline</h3>

        {notes.length === 0 ? (
          <p className="text-sm text-slate-400">No notes yet.</p>
        ) : (
          <div className="flex flex-col gap-4">
            {notes.map((n) => (
              <div key={n._id} className="flex gap-3">
                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary-100 text-xs font-semibold text-primary-600 dark:bg-primary-900/40">
                  {n.author?.name?.[0]?.toUpperCase() || "A"}
                </div>
                <div className="flex-1 rounded-lg bg-slate-50 p-3 dark:bg-slate-900">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold">{n.author?.name}</p>
                    <p className="text-xs text-slate-400">{formatDateTime(n.createdAt)}</p>
                  </div>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{n.note}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {isAgent && (
          <form onSubmit={handleAddNote} className="mt-5 flex flex-col gap-3 sm:flex-row">
            <input
              className="input-field flex-1"
              placeholder="Add an internal note..."
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              maxLength={1000}
            />
            <button type="submit" disabled={savingNote} className="btn-primary sm:w-auto">
              {savingNote ? "Adding..." : "Add Note"}
            </button>
          </form>
        )}
      </div>

      <ConfirmDialog
        open={confirmDelete}
        title="Delete this ticket?"
        message={`This will permanently delete ${ticket.ticketId} and all its notes. This cannot be undone.`}
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setConfirmDelete(false)}
      />
    </div>
  );
};

export default TicketDetails;
