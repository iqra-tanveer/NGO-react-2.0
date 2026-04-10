import React, { useState } from "react";
import Navbar from "../layouts/Navbar";
import Footer from "../layouts/Footer";
import { Link } from "react-router-dom";
import logo from "../../../assets/img/logo.png";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [btnText, setBtnText] = useState("Sign In →");
  const [loading, setLoading] = useState(false);

  const validateEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};
    if (!validateEmail(email)) newErrors.email = "Invalid email";
    if (!password) newErrors.password = "Password required";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    setBtnText("Signing In...");

    setTimeout(() => {
      setBtnText("Signed In ✓");
      setEmail("");
      setPassword("");
      setTimeout(() => {
        setBtnText("Sign In →");
        setLoading(false);
      }, 3000);
    }, 1500);
  };

  return (
    <>
      <Navbar />

      <div className="font-outfit bg-cream text-gray-800 flex flex-col min-h-screen">
        <section className="flex-1 flex items-center justify-center py-16 px-5">
          <div className="w-full max-w-md">
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-forest-dark to-forest-light mx-auto mb-4 p-3 flex items-center justify-center shadow-lg">
                <img src={logo} alt="Logo" className="w-full h-full object-contain brightness-0 invert" />
              </div>
              <h1 className="text-3xl font-black text-gray-900">Welcome Back</h1>
              <p className="text-sm text-gray-500">Sign in to your account</p>
            </div>

            <div className="bg-white border border-stone-200 rounded-2xl p-8 shadow-sm">
              <button className="w-full border border-stone-200 py-3 rounded-xl mb-6 font-bold flex items-center justify-center gap-2 hover:bg-stone-50 transition-colors">
                <span>Continue with Google</span>
              </button>

              <div className="flex items-center gap-3 mb-6 font-outfit">
                <div className="flex-1 h-px bg-stone-100"></div>
                <span className="text-xs text-gray-400 font-bold uppercase tracking-widest">or</span>
                <div className="flex-1 h-px bg-stone-100"></div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`w-full px-4 py-3 border rounded-xl outline-none focus:ring-2 focus:ring-forest/20 transition-all ${errors.email ? "border-red-400" : "border-stone-200"}`}
                  />
                  {errors.email && <p className="text-xs text-red-500 mt-1 font-bold">{errors.email}</p>}
                </div>

                <div>
                  <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`w-full px-4 py-3 border rounded-xl outline-none focus:ring-2 focus:ring-forest/20 transition-all ${errors.password ? "border-red-400" : "border-stone-200"}`}
                  />
                  {errors.password && <p className="text-xs text-red-500 mt-1 font-bold">{errors.password}</p>}
                </div>

                <div className="flex justify-end">
                    <button type="button" className="text-xs font-bold text-forest hover:text-forest-dark">Forgot password?</button>
                </div>

                <button disabled={loading} className="w-full py-3 bg-forest-dark text-white rounded-xl font-bold hover:bg-forest transition-all shadow-md">
                  {btnText}
                </button>
              </form>

              <p className="text-center text-sm mt-8 text-gray-500">
                Don't have an account?{" "}
                <Link to="/signup" className="text-forest font-black hover:underline underline-offset-4">Sign up</Link>
              </p>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
}
