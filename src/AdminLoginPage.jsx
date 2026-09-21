import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext.jsx";
import { userIsInAdminsTable } from "./lib/adminUtils.js";

export default function AdminLoginPage() {
  const { user, loading, isAdmin, adminResolved, signIn, signOut } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!loading && adminResolved && user && isAdmin) {
    return <Navigate to="/admin/customers" replace />;
  }

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const { data, error: signInError } = await signIn(email.trim(), password);
      if (signInError) {
        setError(signInError.message);
        setSubmitting(false);
        return;
      }
      if (!data?.user) {
        setSubmitting(false);
        return;
      }
      const allowed = await userIsInAdminsTable(data.user.id);
      if (!allowed) {
        await signOut();
        setError("This account is not in the admins list.");
        setSubmitting(false);
        return;
      }
      navigate("/admin/customers", { replace: true });
    } catch {
      setError("Something went wrong. Try again.");
    }
    setSubmitting(false);
  };

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-slate-100 to-white px-4 py-12">
      <div className="mx-auto w-full max-w-md">
        <p className="mb-6 text-center">
          <Link to="/" className="text-sm font-medium text-navy hover:underline">
            ← Back to site
          </Link>
        </p>
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-lg">
          <h1 className="text-center text-2xl font-bold text-slate-900">Admin sign in</h1>
          <p className="mt-2 text-center text-sm text-slate-600">
            Sign in with an account that has a row in the <code className="text-slate-800">admins</code> table.
          </p>

          {error && (
            <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800" role="alert">
              {error}
            </p>
          )}

          <form className="mt-6 space-y-4" onSubmit={onSubmit}>
            <div>
              <label htmlFor="admin-email" className="mb-1 block text-sm font-medium text-slate-700">
                Email
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={submitting}
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 disabled:bg-slate-50"
              />
            </div>
            <div>
              <label htmlFor="admin-password" className="mb-1 block text-sm font-medium text-slate-700">
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={submitting}
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 disabled:bg-slate-50"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-lg bg-navy py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-deep disabled:opacity-70"
            >
              {submitting ? "Signing in…" : "Sign in"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
