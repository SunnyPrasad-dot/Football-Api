import { useDispatch } from "react-redux";
import { addFavorite, removeFavorite } from "../redux/action";
import { useNavigate } from "react-router-dom";

export default function MatchCard({ match, removeBtn = false }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleFavorite = () => {
    if (removeBtn) {
      dispatch(removeFavorite(match.match_id));
    } else {
      dispatch(addFavorite(match));
    }
  };

  const team1Score = parseInt(match.team1goals);
  const team2Score = parseInt(match.team2goals);
  const isTeam1Winner = team1Score > team2Score;
  const isTeam2Winner = team2Score > team1Score;

  return (
    <div className="bg-[rgba(10,12,20,0.5)] backdrop-blur-md border border-cyan-400/20 rounded-3xl shadow-[0_8px_30px_rgba(0,200,255,0.06)] overflow-hidden transition-transform transform hover:-translate-y-2">
      {/* Neon Header */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-cyan-400/10">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_12px_rgba(0,220,255,0.6)]"></div>
          <div className="text-xs tracking-wider text-cyan-200 font-semibold">
            ROUND {match.round} • {match.year}
          </div>
        </div>

        <button
          onClick={handleFavorite}
          aria-label={removeBtn ? "Remove favorite" : "Add favorite"}
          className={`p-2 rounded-xl border border-cyan-400/30 backdrop-filter backdrop-blur-sm flex items-center justify-center
            ${removeBtn ? "bg-red-600/10 hover:bg-red-600/20" : "bg-cyan-500/10 hover:bg-cyan-500/20"}
            transition-colors`}
        >
          <svg className="w-4 h-4 text-cyan-200" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        </button>
      </div>

      {/* Main Card Body - split into three stacked zones for futuristic scoreboard */}
      <div className="p-5 grid grid-cols-12 gap-4 items-center">
        {/* Left Team */}
        <div className="col-span-5 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-black text-xl"
               style={{
                 background: "linear-gradient(135deg,#0ea5e9,#06b6d4)",
                 boxShadow: "0 8px 30px rgba(6,182,212,0.18)"
               }}>
            {match.team1.charAt(0)}
          </div>

          <div className="flex-1">
            <div className={`text-lg font-bold ${isTeam1Winner ? "text-cyan-100" : "text-slate-200"}`}>
              {match.team1}
            </div>
            {isTeam1Winner && (
              <div className="inline-block mt-2 px-3 py-1 text-xs rounded-full bg-cyan-800/30 text-cyan-200 font-semibold">
                WINNER
              </div>
            )}
          </div>
        </div>

        {/* Center VS + Score */}
        <div className="col-span-2 flex flex-col items-center justify-center">
          <div className="w-20 h-14 rounded-xl flex items-center justify-center bg-gradient-to-r from-transparent to-cyan-400/10 border border-cyan-400/10">
            <div className="text-cyan-100 font-extrabold text-2xl">{team1Score} : {team2Score}</div>
          </div>
          <div className="mt-2 text-xs text-cyan-200/80 uppercase tracking-wider">Live Score</div>
        </div>

        {/* Right Team */}
        <div className="col-span-5 flex items-center gap-4 justify-end">
          <div className="flex-1 text-right">
            <div className={`text-lg font-bold ${isTeam2Winner ? "text-cyan-100" : "text-slate-200"}`}>
              {match.team2}
            </div>
            {isTeam2Winner && (
              <div className="inline-block mt-2 ml-auto px-3 py-1 text-xs rounded-full bg-cyan-800/30 text-cyan-200 font-semibold">
                WINNER
              </div>
            )}
          </div>
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-black text-xl"
               style={{
                 background: "linear-gradient(135deg,#7dd3fc,#06b6d4)",
                 boxShadow: "0 8px 30px rgba(6,182,212,0.12)"
               }}>
            {match.team2.charAt(0)}
          </div>
        </div>

        {/* Bottom stat row */}
        <div className="col-span-12 mt-3 flex items-center gap-3">
          <div className="flex-1 flex items-center gap-3 bg-[rgba(6,182,212,0.04)] border border-cyan-400/8 rounded-xl p-3">
            <div className="text-xs text-cyan-200/80 uppercase font-semibold tracking-wide">Total Goals</div>
            <div className="ml-auto text-xl font-extrabold text-cyan-100">{team1Score + team2Score}</div>
          </div>

          <div className="w-40">
            <button
              onClick={() => navigate(`/match/${match.match_id}`)}
              className="w-full py-2 rounded-xl text-sm font-semibold uppercase tracking-wider
                         bg-gradient-to-r from-cyan-400/60 to-blue-400/60 hover:from-cyan-400/80 hover:to-blue-400/80
                         border border-cyan-400/30 backdrop-blur-sm shadow-[0_6px_18px_rgba(6,182,212,0.12)]">
              View Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
