import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FiUser, FiMail, FiImage, FiLogOut } from "react-icons/fi";
import useAuth from "../hooks/useAuth";
import { updateProfile } from "../services/authService";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const { profile, refreshProfile, logout } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { name: profile?.name || "", photoURL: profile?.photoURL || "" },
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await updateProfile(data);
      await refreshProfile();
      toast.success("Profile updated");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-2xl font-bold tracking-tight">My Profile</h1>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Manage your account information</p>

      <div className="card mt-6 p-6 sm:p-8">
        <div className="mb-6 flex items-center gap-4">
          {profile?.photoURL ? (
            <img src={profile.photoURL} alt="avatar" className="h-16 w-16 rounded-full object-cover" />
          ) : (
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-100 text-xl font-bold text-primary-600 dark:bg-primary-900/40">
              {profile?.name?.[0]?.toUpperCase() || "U"}
            </div>
          )}
          <div>
            <p className="text-lg font-semibold">{profile?.name}</p>
            <span className="badge bg-primary-50 text-primary-600 capitalize dark:bg-primary-900/30 dark:text-primary-300">
              {profile?.role}
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <div>
            <label className="label">Full Name</label>
            <div className="relative">
              <FiUser className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                className="input-field pl-10"
                {...register("name", { required: "Name is required", minLength: { value: 2, message: "Too short" } })}
              />
            </div>
            {errors.name && <p className="error-text">{errors.name.message}</p>}
          </div>

          <div>
            <label className="label">Profile Picture URL</label>
            <div className="relative">
              <FiImage className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input className="input-field pl-10" placeholder="https://..." {...register("photoURL")} />
            </div>
          </div>

          <div>
            <label className="label">Email</label>
            <div className="relative">
              <FiMail className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input className="input-field bg-slate-50 pl-10 dark:bg-slate-800" value={profile?.email} disabled />
            </div>
            <p className="mt-1 text-xs text-slate-400">Email is managed by your login provider and can't be changed here.</p>
          </div>

          <button type="submit" disabled={loading} className="btn-primary mt-1 w-full sm:w-auto">
            {loading ? "Saving..." : "Save Changes"}
          </button>
        </form>

        <div className="mt-6 border-t border-slate-100 pt-5 dark:border-slate-800">
          <button onClick={handleLogout} className="flex items-center gap-2 text-sm font-medium text-red-500 hover:underline">
            <FiLogOut size={15} /> Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
