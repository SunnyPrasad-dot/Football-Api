import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const signup = async () => {
    setError("");
    if (!email || !pass || !confirmPass) {
      setError("All fields are required!");
      return;
    }
    if (!email.includes("@")) {
      setError("Please enter a valid email address!");
      return;
    }
    if (pass.length < 6) {
      setError("Password must be at least 6 characters!");
      return;
    }
    if (pass !== confirmPass) {
      setError("Passwords do not match!");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("https://football-8d44d-default-rtdb.firebaseio.com/users.json");
      const data = await res.json();
      const users = data ? Object.values(data) : [];
      const userExists = users.some(
        (u) => u.email?.trim().toLowerCase() === email.trim().toLowerCase()
      );
      if (userExists) {
        setError("Email already registered! Try another one.");
        setLoading(false);
        return;
      }
      await fetch("https://football-8d44d-default-rtdb.firebaseio.com/users.json", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, pass }),
      });
      alert("Signup Successful! Please login.");
      navigate("/login");
    } catch (err) {
      setError("Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[radial-gradient(ellipse_at_top_left,#032033,#06131c)] p-8">
      <div className="w-full max-w-md rounded-3xl bg-[rgba(6,11,20,0.6)] border border-cyan-400/8 p-8">
        <div className="text-center mb-6">
          <div className="w-16 h-16 mx-auto rounded-xl" style={{ background: "linear-gradient(135deg,#06b6d4,#0ea5e9)" }}></div>
          <h2 className="text-2xl font-extrabold text-cyan-100 mt-4">Create Account</h2>
          <p className="text-slate-300">Join the neon community</p>
        </div>

        {error && <div className="mb-4 p-3 rounded-lg bg-[rgba(255,0,0,0.04)] border border-red-400/10 text-red-300">{error}</div>}

        <div className="space-y-4">
          <div>
            <label className="text-xs text-slate-300">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full mt-1 px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.02)] border border-cyan-400/8 outline-none"
            />
          </div>

          <div>
            <label className="text-xs text-slate-300">Password</label>
            <input
              type="password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              placeholder="••••••••"
              className="w-full mt-1 px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.02)] border border-cyan-400/8 outline-none"
            />
          </div>

          <div>
            <label className="text-xs text-slate-300">Confirm Password</label>
            <input
              type="password"
              value={confirmPass}
              onChange={(e) => setConfirmPass(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && signup()}
              placeholder="••••••••"
              className="w-full mt-1 px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.02)] border border-cyan-400/8 outline-none"
            />
          </div>

          <button
            onClick={signup}
            disabled={loading}
            className={`w-full py-3 rounded-xl font-bold ${loading ? "bg-slate-500/30" : "bg-gradient-to-r from-cyan-400 to-blue-400 text-white"}`}
          >
            {loading ? "Creating Account..." : "Sign Up"}
          </button>
        </div>

        <div className="text-center mt-6 text-slate-300">
          Already have an account?{" "}
          <span onClick={() => navigate("/login")} className="text-cyan-200 font-semibold cursor-pointer">Login</span>
        </div>
      </div>
    </div>
  );
}
