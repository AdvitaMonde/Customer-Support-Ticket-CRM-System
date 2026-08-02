import { Link } from "react-router-dom";
import { FiTrash2 } from "react-icons/fi";
import StatusBadge from "./StatusBadge";
import PriorityBadge from "./PriorityBadge";

const formatDate = (d) =>
  new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

const TicketRow = ({ ticket, canDelete, onDelete }) => (
  <tr className="border-b border-slate-100 text-sm hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900">
    <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs font-medium text-primary-600">
      {ticket.ticketId}
    </td>
    <td className="px-4 py-3.5">{ticket.customerName}</td>
    <td className="px-4 py-3.5 text-slate-500">{ticket.customerEmail}</td>
    <td className="max-w-[220px] truncate px-4 py-3.5">{ticket.subject}</td>
    <td className="px-4 py-3.5">
      <PriorityBadge priority={ticket.priority} />
    </td>
    <td className="px-4 py-3.5">
      <StatusBadge status={ticket.status} />
    </td>
    <td className="whitespace-nowrap px-4 py-3.5 text-slate-500">{formatDate(ticket.createdAt)}</td>
    <td className="whitespace-nowrap px-4 py-3.5 text-slate-500">{formatDate(ticket.updatedAt)}</td>
    <td className="whitespace-nowrap px-4 py-3.5">
      <div className="flex items-center gap-3">
        <Link to={`/tickets/${ticket._id}`} className="font-medium text-primary-600 hover:underline">
          View
        </Link>
        {canDelete && (
          <button onClick={() => onDelete(ticket)} className="text-slate-400 hover:text-red-500">
            <FiTrash2 size={15} />
          </button>
        )}
      </div>
    </td>
  </tr>
);

export default TicketRow;
