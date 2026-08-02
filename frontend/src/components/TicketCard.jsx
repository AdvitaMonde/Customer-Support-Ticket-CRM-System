import { Link } from "react-router-dom";
import { FiTrash2, FiChevronRight } from "react-icons/fi";
import StatusBadge from "./StatusBadge";
import PriorityBadge from "./PriorityBadge";

const formatDate = (d) =>
  new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

const TicketCard = ({ ticket, canDelete, onDelete }) => (
  <div className="card flex flex-col gap-3 p-4">
    <div className="flex items-start justify-between gap-2">
      <div className="min-w-0">
        <p className="font-mono text-xs font-medium text-primary-600">{ticket.ticketId}</p>
        <p className="mt-0.5 truncate text-sm font-semibold">{ticket.subject}</p>
      </div>
      <div className="flex gap-1.5">
        <PriorityBadge priority={ticket.priority} />
      </div>
    </div>

    <p className="truncate text-xs text-slate-400">
      {ticket.customerName} · {ticket.customerEmail}
    </p>

    <div className="flex items-center justify-between text-xs text-slate-400">
      <span>Created {formatDate(ticket.createdAt)}</span>
      <StatusBadge status={ticket.status} />
    </div>

    <div className="flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
      <Link to={`/tickets/${ticket._id}`} className="flex items-center gap-1 text-sm font-medium text-primary-600">
        View details <FiChevronRight size={14} />
      </Link>
      {canDelete && (
        <button onClick={() => onDelete(ticket)} className="text-slate-400 hover:text-red-500">
          <FiTrash2 size={16} />
        </button>
      )}
    </div>
  </div>
);

export default TicketCard;
