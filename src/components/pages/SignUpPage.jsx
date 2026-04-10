import React, { useEffect, useState } from "react";
import Navbar from "../layouts/Navbar";
import Footer from "../layouts/Footer";
import { Link } from "react-router-dom";
import logo from "../../../assets/img/logo.png";

export default function SignUpPage() {
  const [form, setForm] = useState({
    first: "",
    last: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
    terms: false,
  });

  const [errors, setErrors] = useState({});
  const [btnText, setBtnText] = useState("Create Account →");
  const [loading, setLoading] = useState(false);
  const [strength, setStrength] = useState(0);

  useEffect(() => {
    let score = 0;
    if (form.password.length >= 8) score++;
    if (/[A-Z]/.test(form.password)) score++;
    if (/[0-9]/.test(form.password)) score++;
    if (/[^A-Za-z0-9]/.test(form.password)) score++;
    setStrength(score);
  }, [form.password]);

  const validateEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};

    if (!form.first.trim()) newErrors.first = "Required";
    if (!form.last.trim()) newErrors.last = "Required";
    if (!validateEmail(form.email)) newErrors.email = "Invalid email";
    if (form.password.length < 8) newErrors.password = "Min 8 chars";
    if (form.confirm !== form.password) newErrors.confirm = "Passwords must match";
    if (!form.terms) newErrors.terms = "Accept terms";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    setBtnText("Creating Account...");

    setTimeout(() => {
      setBtnText("Account Created ✓");
      setForm({
        first: "",
        last: "",
        email: "",
        phone: "",
        password: "",
        confirm: "",
        terms: false,
      });

      setTimeout(() => {
        setBtnText("Create Account →");
        setLoading(false);
      }, 3000);
    }, 1500);
  };

  const strengthColors = [
    "bg-stone-200",
    "bg-red-400",
    "bg-amber",
    "bg-amber-light",
    "bg-green-500",
  ];

  const strengthLabels = ["", "Weak", "Fair", "Good", "Strong"];

  return (
    <>
      <Navbar />

      <div className="font-outfit bg-cream text-gray-800 flex flex-col min-h-screen">
        <section className="flex-1 flex justify-center items-center py-16 px-5">
          <div className="w-full max-w-lg">
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-forest-dark to-forest-light mx-auto mb-4 p-3 flex items-center justify-center shadow-lg">
                <img src={logo} alt="Logo" className="w-full h-full object-contain brightness-0 invert" />
              </div>
              <h1 className="text-3xl font-black text-gray-900">Create Your Account</h1>
              <p className="text-gray-500 text-sm">Join Shajar Hope Alliance</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-200">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <input
                      name="first"
                      placeholder="First Name"
                      value={form.first}
                      onChange={handleChange}
                      className={`w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-forest/20 transition-all ${errors.first ? "border-red-400" : "border-stone-200"}`}
                    />
                    {errors.first && <p className="text-xs text-red-500 mt-1 font-bold">{errors.first}</p>}
                  </div>
                  <div>
                    <input
                      name="last"
                      placeholder="Last Name"
                      value={form.last}
                      onChange={handleChange}
                      className={`w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-forest/20 transition-all ${errors.last ? "border-red-400" : "border-stone-200"}`}
                    />
                    {errors.last && <p className="text-xs text-red-500 mt-1 font-bold">{errors.last}</p>}
                  </div>
                </div>

                <div>
                  <input
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    className={`w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-forest/20 transition-all ${errors.email ? "border-red-400" : "border-stone-200"}`}
                  />
                  {errors.email && <p className="text-xs text-red-500 mt-1 font-bold">{errors.email}</p>}
                </div>

                <input
                  name="phone"
                  placeholder="Phone (optional)"
                  value={form.phone}
                  onChange={handleChange}
                  className="w-full p-3 border border-stone-200 rounded-xl outline-none focus:ring-2 focus:ring-forest/20"
                />

                <div>
                  <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={handleChange}
                    className={`w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-forest/20 transition-all ${errors.password ? "border-red-400" : "border-stone-200"}`}
                  />
                  {errors.password && <p className="text-xs text-red-500 mt-1 font-bold">{errors.password}</p>}
                </div>

                <div className="px-1">
                    <div className="flex gap-1.5 mb-1.5">
                    {[1, 2, 3, 4].map((i) => (
                        <div
                        key={i}
                        className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${
                            i <= strength ? strengthColors[strength] : "bg-stone-100"
                        }`}
                        />
                    ))}
                    </div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                    Security: <span className={form.password ? strengthColors[strength].replace('bg-', 'text-') : ''}>{form.password ? strengthLabels[strength] : 'None'}</span>
                    </p>
                </div>

                <div>
                  <input
                    type="password"
                    name="confirm"
                    placeholder="Confirm Password"
                    value={form.confirm}
                    onChange={handleChange}
                    className={`w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-forest/20 transition-all ${errors.confirm ? "border-red-400" : "border-stone-200"}`}
                  />
                  {errors.confirm && <p className="text-xs text-red-500 mt-1 font-bold">{errors.confirm}</p>}
                </div>

                <div className="flex items-center gap-3 py-2">
                  <input
                    type="checkbox"
                    name="terms"
                    id="terms"
                    checked={form.terms}
                    onChange={handleChange}
                    className="w-4 h-4 accent-forest cursor-pointer"
                  />
                  <label htmlFor="terms" className={`text-xs font-bold cursor-pointer transition-colors ${errors.terms ? 'text-red-500' : 'text-gray-500'}`}>
                    I agree to the Terms of Service and Privacy Policy
                  </label>
                </div>

                <button
                  disabled={loading}
                  className="w-full bg-forest-dark text-white py-3.5 rounded-xl font-bold hover:bg-forest transition-all shadow-md mt-2"
                >
                  {btnText}
                </button>
              </form>

              <p className="text-center text-sm mt-8 text-gray-500">
                Already have an account?{" "}
                <Link to="/signin" className="text-forest font-black hover:underline underline-offset-4">Sign In</Link>
              </p>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
}
