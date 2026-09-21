import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function AdminLayout({ children }) {
  const { user, signOut } = useAuth();

  const navCls = ({ isActive }) =>
    `rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
      isActive ? "bg-slate-100 text-navy" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
    }`;

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="flex flex-col gap-3 border-b border-slate-200 bg-white px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex flex-wrap items-center gap-4">
          <Link to="/admin/customers" className="text-lg font-bold text-navy">
            Paloma Admin
          </Link>
          <nav className="flex flex-wrap items-center gap-1" aria-label="Admin sections">
            <NavLink to="/admin/customers" className={navCls} end>
              Customers
            </NavLink>
            <NavLink to="/admin/early-access" className={navCls}>
              Early access
            </NavLink>
          </nav>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <span className="hidden text-slate-600 sm:inline">{user?.email}</span>
          <Link
            to="/"
            className="rounded-md border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-700 transition-colors hover:bg-slate-50"
          >
            Site
          </Link>
          <button
            type="button"
            onClick={() => signOut()}
            className="rounded-md bg-navy px-3 py-1.5 font-semibold text-white transition-colors hover:bg-navy-deep"
          >
            Log out
          </button>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">{children}</main>
    </div>
  );
}
