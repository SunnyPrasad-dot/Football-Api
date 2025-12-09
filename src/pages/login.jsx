import { useDispatch } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import { loginUser } from "../redux/action";

export default function Login() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const redirect = location.state?.from?.pathname || "/";

  const login = async () => {
    setError("");
    if (!email || !pass) {
      setError("All fields are required!");
      return;
    }
    try {
      const res = await fetch("https://football-8d44d-default-rtdb.firebaseio.com/users.json");
      const data = await res.json();
      if (!data) {
        setError("No users found! Please signup first.");
        return;
      }
      const users = Object.values(data);
      const user = users.find(
        (u) =>
          u.email?.trim().toLowerCase() === email.trim().toLowerCase() &&
          u.pass === pass
      );
      if (!user) {
        setError("Invalid email or password!");
        return;
      }
      dispatch(loginUser(email));
      navigate(redirect);
    } catch (err) {
      setError("Login failed. Please try again later.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[radial-gradient(ellipse_at_top_left,#032033,#06131c)] p-8">
      <div className="w-full max-w-md rounded-3xl bg-[rgba(6,11,20,0.6)] border border-cyan-400/8 p-8">
        <div className="text-center mb-6">
          <div className="w-16 h-16 mx-auto rounded-xl" style={{ background: "linear-gradient(135deg,#0ea5e9,#06b6d4)" }}></div>
          <h2 className="text-2xl font-extrabold text-cyan-100 mt-4">Welcome Back</h2>
          <p className="text-slate-300">Sign in to access features</p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-[rgba(255,0,0,0.04)] border border-red-400/10 text-red-300">
            {error}
          </div>
        )}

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
              onKeyPress={(e) => e.key === "Enter" && login()}
              placeholder="••••••••"
              className="w-full mt-1 px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.02)] border border-cyan-400/8 outline-none"
            />
          </div>

          <button onClick={login} className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-400 text-white font-bold">
            Sign In
          </button>
        </div>

        <div className="text-center mt-6 text-slate-300">
          Don't have an account?{" "}
          <span onClick={() => navigate("/signup")} className="text-cyan-200 font-semibold cursor-pointer">Sign up</span>
        </div>
      </div>
    </div>
  );
}
