import { AnimatePresence, motion } from "framer-motion";
import { FiAlertTriangle } from "react-icons/fi";

const ConfirmDialog = ({ open, title, message, onConfirm, onCancel, confirmLabel = "Confirm", danger = true }) => (
  <AnimatePresence>
    {open && (
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onCancel}
      >
        <motion.div
          className="card w-full max-w-sm p-6"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-red-500 dark:bg-red-900/30">
            <FiAlertTriangle size={20} />
          </div>
          <h3 className="mb-1 text-lg font-semibold">{title}</h3>
          <p className="mb-6 text-sm text-slate-500 dark:text-slate-400">{message}</p>
          <div className="flex justify-end gap-3">
            <button className="btn-secondary" onClick={onCancel}>
              Cancel
            </button>
            <button className={danger ? "btn-danger" : "btn-primary"} onClick={onConfirm}>
              {confirmLabel}
            </button>
          </div>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

export default ConfirmDialog;
