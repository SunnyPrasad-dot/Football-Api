import { useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";

export default function MatchDetails() {
  const { id } = useParams();
  const nav = useNavigate();

  const match = useSelector((s) =>
    s.footballMatches.find((m) => m.match_id === id)
  );

  if (!match) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="bg-[rgba(20,22,30,0.6)] p-8 rounded-2xl border border-red-400/10">
          <div className="text-red-300 font-bold text-xl mb-3">Match Not Found</div>
          <p className="text-slate-300 mb-4">The match you're looking for doesn't exist.</p>
          <button onClick={() => nav("/")} className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-400 text-white">
            Back
          </button>
        </div>
      </div>
    );
  }

  const team1Score = parseInt(match.team1goals);
  const team2Score = parseInt(match.team2goals);
  const isTeam1Winner = team1Score > team2Score;
  const isTeam2Winner = team2Score > team1Score;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="rounded-3xl overflow-hidden bg-[rgba(6,11,20,0.5)] border border-cyan-400/10 shadow-[0_20px_60px_rgba(6,182,212,0.06)]">
        <header className="px-6 py-5 border-b border-cyan-400/6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: "linear-gradient(135deg,#0ea5e9,#06b6d4)" }}>
            <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-cyan-100">Match Details</h1>
            <p className="text-slate-300">Round {match.round} • {match.year}</p>
          </div>
        </header>

        <main className="p-6">
          <div className="bg-[rgba(255,255,255,0.02)] rounded-2xl p-6 mb-6 border border-cyan-400/6">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 rounded-3xl flex items-center justify-center"
                   style={{ background: "linear-gradient(135deg,#0ea5e9,#06b6d4)" }}>
                <div className="text-white font-black text-3xl">{match.team1.charAt(0)}</div>
              </div>

              <div className="flex-1">
                <div className={`text-2xl font-extrabold ${isTeam1Winner ? "text-cyan-100" : "text-slate-200"}`}>{match.team1}</div>
                {isTeam1Winner && <div className="mt-2 inline-block px-3 py-1 rounded-full bg-cyan-800/30 text-cyan-200 text-sm font-semibold">Winner</div>}
              </div>

              <div className={`text-5xl font-black px-6 py-3 rounded-xl ${isTeam1Winner ? "bg-cyan-500 text-white" : "bg-slate-700 text-slate-200"}`}>
                {match.team1goals}
              </div>
            </div>

            <div className="flex items-center gap-6 mt-6">
              <div className={`text-5xl font-black px-6 py-3 rounded-xl ${isTeam2Winner ? "bg-cyan-500 text-white" : "bg-slate-700 text-slate-200"}`}>
                {match.team2goals}
              </div>

              <div className="flex-1 text-right">
                <div className={`text-2xl font-extrabold ${isTeam2Winner ? "text-cyan-100" : "text-slate-200"}`}>{match.team2}</div>
                {isTeam2Winner && <div className="mt-2 inline-block px-3 py-1 rounded-full bg-cyan-800/30 text-cyan-200 text-sm font-semibold">Winner</div>}
              </div>

              <div className="w-20 h-20 rounded-3xl flex items-center justify-center"
                   style={{ background: "linear-gradient(135deg,#7dd3fc,#06b6d4)" }}>
                <div className="text-white font-black text-3xl">{match.team2.charAt(0)}</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="p-4 rounded-xl bg-[rgba(255,255,255,0.02)] border border-cyan-400/6">
              <div className="text-xs text-cyan-200 uppercase font-semibold">Year</div>
              <div className="text-2xl font-extrabold text-cyan-100">{match.year}</div>
            </div>
            <div className="p-4 rounded-xl bg-[rgba(255,255,255,0.02)] border border-cyan-400/6">
              <div className="text-xs text-cyan-200 uppercase font-semibold">Round</div>
              <div className="text-2xl font-extrabold text-cyan-100">{match.round}</div>
            </div>
            <div className="p-4 rounded-xl bg-[rgba(255,255,255,0.02)] border border-cyan-400/6">
              <div className="text-xs text-cyan-200 uppercase font-semibold">Total Goals</div>
              <div className="text-2xl font-extrabold text-cyan-100">{team1Score + team2Score}</div>
            </div>
          </div>

          <div className="flex gap-3">
            <button className="flex-1 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-400 text-white font-bold" onClick={() => nav("/")}>
              Back to Matches
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
