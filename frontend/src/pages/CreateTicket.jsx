import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { FiArrowLeft } from "react-icons/fi";
import useAuth from "../hooks/useAuth";
import { createTicket } from "../services/ticketService";

const CreateTicket = () => {
  const { profile } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      customerName: profile?.name || "",
      customerEmail: profile?.email || "",
      priority: "Medium",
      category: "General",
    },
  });

  const onSubmit = async (data) => {
    try {
      const ticket = await createTicket(data);
      toast.success(`Ticket ${ticket.ticketId} created!`);
      navigate(`/tickets/${ticket._id}`);
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="mx-auto max-w-2xl">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-primary-600"
      >
        <FiArrowLeft size={15} /> Back
      </button>

      <div className="card p-6 sm:p-8">
        <h1 className="text-xl font-bold">Create New Ticket</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Describe your issue and our support team will get back to you.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 flex flex-col gap-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="label">Customer Name</label>
              <input
                className="input-field"
                {...register("customerName", {
                  required: "Name is required",
                  minLength: { value: 2, message: "Too short" },
                  maxLength: { value: 80, message: "Too long" },
                })}
              />
              {errors.customerName && <p className="error-text">{errors.customerName.message}</p>}
            </div>
            <div>
              <label className="label">Customer Email</label>
              <input
                type="email"
                className="input-field"
                {...register("customerEmail", {
                  required: "Email is required",
                  pattern: { value: /^\S+@\S+\.\S+$/, message: "Invalid email" },
                })}
              />
              {errors.customerEmail && <p className="error-text">{errors.customerEmail.message}</p>}
            </div>
          </div>

          <div>
            <label className="label">Subject</label>
            <input
              className="input-field"
              placeholder="Brief summary of the issue"
              {...register("subject", {
                required: "Subject is required",
                minLength: { value: 5, message: "Minimum 5 characters" },
                maxLength: { value: 120, message: "Maximum 120 characters" },
              })}
            />
            {errors.subject && <p className="error-text">{errors.subject.message}</p>}
          </div>

          <div>
            <label className="label">Description</label>
            <textarea
              rows={5}
              className="input-field resize-none"
              placeholder="Provide as much detail as possible..."
              {...register("description", {
                required: "Description is required",
                minLength: { value: 10, message: "Minimum 10 characters" },
                maxLength: { value: 3000, message: "Maximum 3000 characters" },
              })}
            />
            {errors.description && <p className="error-text">{errors.description.message}</p>}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="label">Priority</label>
              <select className="input-field" {...register("priority")}>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
            <div>
              <label className="label">Category</label>
              <select className="input-field" {...register("category")}>
                <option value="Technical">Technical</option>
                <option value="Billing">Billing</option>
                <option value="General">General</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <button type="submit" disabled={isSubmitting} className="btn-primary mt-2 w-full sm:w-auto">
            {isSubmitting ? "Creating..." : "Create Ticket"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateTicket;
