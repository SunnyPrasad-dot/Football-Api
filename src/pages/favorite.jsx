import { useSelector } from "react-redux";
import MatchCard from "../components/matchCard";

export default function Favorites() {
  const fav = useSelector((state) => state.favorites);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
             style={{ background: "linear-gradient(135deg,#0ea5e9,#06b6d4)" }}>
          <svg className="w-6 h-6 text-white" viewBox="0 0 20 20" fill="currentColor">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        </div>

        <div>
          <h1 className="text-3xl font-extrabold text-cyan-100">Favorite Matches</h1>
          <p className="text-slate-300">Your curated neon list</p>
        </div>
      </div>

      <div className="h-1 w-36 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full mb-6"></div>

      {fav.length === 0 ? (
        <div className="p-12 rounded-3xl bg-[rgba(255,255,255,0.02)] border border-cyan-400/8 text-center">
          <div className="w-24 h-24 mx-auto rounded-xl bg-gradient-to-br from-cyan-400 to-blue-400 mb-4"></div>
          <h2 className="text-xl font-bold text-cyan-100 mb-2">No Favorites Yet</h2>
          <p className="text-slate-300 mb-6">Tap the star on any match to save it here.</p>
          <a href="/" className="inline-block px-6 py-2 rounded-xl bg-gradient-to-r from-cyan-400/60 to-blue-400/60">Browse Matches</a>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {fav.map((match) => (
              <MatchCard key={match.match_id} match={match} removeBtn={true} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
