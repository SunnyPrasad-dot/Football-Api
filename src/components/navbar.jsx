import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Navbar() {
  const location = useLocation();
  const isAuth = useSelector((state) => state.isAuth);

  const isActive = (path) => location.pathname === path;

  return (
    <aside className="fixed left-6 top-6 bottom-6 w-20 rounded-3xl bg-[rgba(8,10,18,0.5)] backdrop-blur-md border border-cyan-400/8 flex flex-col items-center py-6 z-50 shadow-[0_12px_40px_rgba(6,182,212,0.06)]">
      {/* Neon logo */}
      <div className="mb-6 flex flex-col items-center gap-2">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center"
             style={{ background: "linear-gradient(135deg,#0ea5e9,#06b6d4)", boxShadow: "0 12px 40px rgba(6,182,212,0.18)" }}>
          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div className="text-xs text-cyan-100 font-extrabold tracking-widest">NEON</div>
      </div>

      {/* Nav buttons */}
      <nav className="flex-1 flex flex-col items-center gap-3 w-full">
        <Link to="/" className={`w-full flex items-center justify-center py-3 rounded-2xl transition ${isActive("/") ? "bg-cyan-400/12 ring-1 ring-cyan-400/30" : "hover:bg-white/5"}`}>
          <svg className={`w-5 h-5 ${isActive("/") ? "text-cyan-200" : "text-slate-300"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
        </Link>

        <Link to="/favorites" className={`w-full flex items-center justify-center py-3 rounded-2xl transition ${isActive("/favorites") ? "bg-cyan-400/12 ring-1 ring-cyan-400/30" : "hover:bg-white/5"}`}>
          <svg className={`w-5 h-5 ${isActive("/favorites") ? "text-cyan-200" : "text-slate-300"}`} viewBox="0 0 20 20" fill="currentColor">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        </Link>

        {!isAuth && (
          <>
            <Link to="/login" className={`w-full flex items-center justify-center py-3 rounded-2xl transition ${isActive("/login") ? "bg-cyan-400/12 ring-1 ring-cyan-400/30" : "hover:bg-white/5"}`}>
              <svg className={`w-5 h-5 ${isActive("/login") ? "text-cyan-200" : "text-slate-300"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
              </svg>
            </Link>

            <Link to="/signup" className={`w-full flex items-center justify-center py-3 rounded-2xl transition ${isActive("/signup") ? "bg-cyan-400/12 ring-1 ring-cyan-400/30" : "hover:bg-white/5"}`}>
              <svg className={`w-5 h-5 ${isActive("/signup") ? "text-cyan-200" : "text-slate-300"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
            </Link>
          </>
        )}
      </nav>

      {/* Auth dot */}
      <div className="mt-6">
        {isAuth ? (
          <div className="w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_14px_rgba(6,182,212,0.7)]"></div>
        ) : (
          <div className="w-3 h-3 rounded-full bg-slate-700"></div>
        )}
      </div>
    </aside>
  );
}
