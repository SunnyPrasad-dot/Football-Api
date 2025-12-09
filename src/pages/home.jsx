import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { getMatches } from "../redux/action";
import { useNavigate } from "react-router-dom";
import MatchCard from "../components/matchCard";

export default function Home() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, isError, footballMatches, isAuth } = useSelector((s) => s);
  const [showLoginPopup, setShowLoginPopup] = useState(false);

  useEffect(() => {
    dispatch(getMatches());
  }, [dispatch]);

  useEffect(() => {
    if (!isAuth) {
      const timer = setTimeout(() => {
        setShowLoginPopup(true);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isAuth]);

  const closePopup = () => setShowLoginPopup(false);
  const goToLogin = () => {
    setShowLoginPopup(false);
    navigate("/login");
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="space-y-4 text-center">
          <div className="w-28 h-28 rounded-full bg-gradient-to-br from-cyan-400 to-blue-400 animate-spin shadow-[0_12px_40px_rgba(6,182,212,0.12)]"></div>
          <div className="text-cyan-100 font-extrabold text-2xl">Loading Live Matches...</div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="bg-[rgba(20,22,30,0.6)] backdrop-blur-md p-8 rounded-2xl border border-red-400/10">
          <div className="text-red-300 font-bold text-xl mb-3">Connection Error</div>
          <p className="text-slate-300 mb-6">Unable to load match data. Check connection and retry.</p>
          <button
            onClick={() => dispatch(getMatches())}
            className="px-6 py-2 rounded-lg bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="max-w-7xl mx-auto pb-12">
      {/* Hero */}
      <section className="mt-8 mb-8 rounded-3xl p-6 relative bg-[linear-gradient(180deg,rgba(6,11,20,0.6),rgba(6,11,20,0.4))] border border-cyan-400/10">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm uppercase text-cyan-200 font-bold tracking-widest">LIVE</div>
            <h1 className="text-4xl font-extrabold text-cyan-100">FOOTBALL — NEON SCOREBOARD</h1>
            <p className="text-slate-300 mt-2">Real-time scores, highlights and deep-dive match cards</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-3xl font-black text-cyan-100">{footballMatches.length}</div>
              <div className="text-xs text-slate-300">Matches</div>
            </div>
            <button
              onClick={() => navigate("/favorites")}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-400/60 to-blue-400/60 border border-cyan-400/30"
            >
              Favorites
            </button>
          </div>
        </div>
      </section>

      {/* Stats grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="p-4 rounded-2xl bg-[rgba(6,11,20,0.5)] border border-cyan-400/8">
          <div className="text-xs text-cyan-200 uppercase font-semibold">Total Matches</div>
          <div className="text-2xl font-extrabold text-cyan-100">{footballMatches.length}</div>
        </div>
        <div className="p-4 rounded-2xl bg-[rgba(6,11,20,0.5)] border border-cyan-400/8">
          <div className="text-xs text-cyan-200 uppercase font-semibold">Completed</div>
          <div className="text-2xl font-extrabold text-cyan-100">
            {footballMatches.filter(m => parseInt(m.team1goals) !== parseInt(m.team2goals)).length}
          </div>
        </div>
        <div className="p-4 rounded-2xl bg-[rgba(6,11,20,0.5)] border border-cyan-400/8">
          <div className="text-xs text-cyan-200 uppercase font-semibold">Total Goals</div>
          <div className="text-2xl font-extrabold text-cyan-100">
            {footballMatches.reduce((acc, m) => acc + parseInt(m.team1goals) + parseInt(m.team2goals), 0)}
          </div>
        </div>
      </section>

      {/* Matches list */}
      <section className="space-y-5">
        {footballMatches.length === 0 ? (
          <div className="p-12 rounded-2xl text-center bg-[rgba(255,255,255,0.02)] border border-dashed border-cyan-400/8">
            <div className="text-slate-300 mb-2">No matches available — check back soon.</div>
          </div>
        ) : (
          footballMatches.map((match, i) => (
            <div key={match.match_id} style={{ animationDelay: `${i * 60}ms` }} className="animate-[fadeIn_400ms_ease]">
              <MatchCard match={match} />
            </div>
          ))
        )}
      </section>

      {/* Login popup */}
      {showLoginPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[rgba(6,11,20,0.6)] border border-cyan-400/10 rounded-3xl p-6">
            <div className="flex justify-end">
              <button onClick={closePopup} className="text-slate-300">✕</button>
            </div>
            <div className="text-center py-4">
              <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-cyan-400 to-blue-400 shadow-[0_12px_40px_rgba(6,182,212,0.12)] mb-4"></div>
              <h3 className="text-cyan-100 text-2xl font-extrabold">Sign in to personalize</h3>
              <p className="text-slate-300 mt-2">Save favorites and get updates</p>
              <div className="mt-6 space-y-3">
                <button onClick={goToLogin} className="w-full py-2 rounded-xl bg-gradient-to-r from-cyan-400/60 to-blue-400/60">Login</button>
                <button onClick={closePopup} className="w-full py-2 rounded-xl bg-transparent border border-cyan-400/8">Continue</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
