import React, { useState, useEffect } from "react";
import Navbar from "../layouts/Navbar";
import Footer from "../layouts/Footer";
import { studentsDB } from "../../database/students";

export default function StudentsPage() {
  const [students, setStudents] = useState(studentsDB);
  const [view, setView] = useState("cards");
  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState([]);
  const [showAdd, setShowAdd] = useState(false);

  const [form, setForm] = useState({
    name: "",
    university: "",
    program: "",
    year: "",
    amount: "",
    status: "Active",
    gpa: "",
    city: "",
  });

  useEffect(() => {
    let result = students.filter((s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.university.toLowerCase().includes(search.toLowerCase())
    );
    setFiltered(result);
  }, [search, students]);

  const handleAdd = (e) => {
    e.preventDefault();
    const newStudent = {
      ...form,
      id: Date.now(),
      year: Number(form.year),
      amount: Number(form.amount),
      gpa: Number(form.gpa),
    };
    setStudents([...students, newStudent]);
    setShowAdd(false);
    setForm({ name: "", university: "", program: "", year: "", amount: "", status: "Active", gpa: "", city: "" });
  };

  const deleteStudent = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  const stats = [
    { label: 'Total Students', value: students.length, icon: '👥' },
    { label: 'Active Support', value: students.filter(s => s.status === 'Active').length, icon: '✅' },
    { label: 'Total Funded', value: `PKR ${students.reduce((sum, s) => sum + s.amount, 0).toLocaleString()}`, icon: '💰' },
    { label: 'Avg GPA', value: students.length > 0 ? (students.reduce((sum, s) => sum + s.gpa, 0) / students.length).toFixed(2) : '0.00', icon: '⭐' }
  ];

  return (
    <>
      <Navbar />

      <div className="font-outfit bg-cream text-gray-800 flex flex-col min-h-screen">
        <section className="bg-gradient-to-br from-forest-dark via-forest to-forest-light text-white py-16 text-center">
          <div className="max-w-4xl mx-auto px-5">
            <h1 className="text-4xl md:text-5xl font-black mb-4">Student Directory</h1>
            <p className="text-white/80 max-w-xl mx-auto">
              Transparent tracking of our beneficiaries and their academic progress across various institutions.
            </p>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-5 py-12 w-full">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {stats.map((stat, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm text-center">
                <div className="text-2xl mb-2">{stat.icon}</div>
                <div className="text-2xl font-black text-forest-dark">{stat.value}</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-col md:flex-row gap-4 mb-8 items-center justify-between">
            <div className="relative w-full md:max-w-md">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
                <input
                    type="text"
                    placeholder="Search by name or university..."
                    className="w-full pl-12 pr-4 py-3 bg-white border border-stone-200 rounded-xl outline-none focus:ring-2 focus:ring-forest/10 transition-all font-semibold text-sm"
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>
            
            <div className="flex gap-3 w-full md:w-auto">
                <div className="flex bg-white p-1 rounded-xl border border-stone-200">
                    <button 
                        onClick={() => setView("cards")}
                        className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${view === 'cards' ? 'bg-forest text-white shadow-md' : 'text-gray-400 hover:text-forest'}`}
                    >
                        Grid
                    </button>
                    <button 
                        onClick={() => setView("list")}
                        className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${view === 'list' ? 'bg-forest text-white shadow-md' : 'text-gray-400 hover:text-forest'}`}
                    >
                        List
                    </button>
                </div>
                <button
                    onClick={() => setShowAdd(true)}
                    className="flex-1 md:flex-none bg-forest-dark text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg hover:bg-forest transition-all"
                >
                    + Add Student
                </button>
            </div>
          </div>

          {view === "cards" ? (
            <div className="grid md:grid-cols-3 gap-6">
              {filtered.map((s) => (
                <div key={s.id} className="bg-white border border-stone-200 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all group relative">
                    <button onClick={() => deleteStudent(s.id)} className="absolute top-4 right-4 text-gray-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100">✕</button>
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 rounded-full bg-forest-light/10 flex items-center justify-center text-xl">🎓</div>
                        <div>
                            <h3 className="font-black text-gray-900">{s.name}</h3>
                            <p className="text-xs font-bold text-amber-light uppercase">{s.university}</p>
                        </div>
                    </div>
                    <div className="space-y-2 mb-6">
                        <div className="flex justify-between text-xs font-semibold">
                            <span className="text-gray-400">Program</span>
                            <span className="text-gray-700">{s.program}</span>
                        </div>
                        <div className="flex justify-between text-xs font-semibold">
                            <span className="text-gray-400">Year</span>
                            <span className="text-gray-700">{s.year}{s.year === 1 ? 'st' : s.year === 2 ? 'nd' : s.year === 3 ? 'rd' : 'th'} Year</span>
                        </div>
                        <div className="flex justify-between text-xs font-semibold">
                            <span className="text-gray-400">GPA</span>
                            <span className="text-forest font-black">{s.gpa.toFixed(2)}</span>
                        </div>
                    </div>
                    <div className="pt-4 border-t border-stone-50 flex justify-between items-center">
                        <span className="text-sm font-black text-gray-900">PKR {s.amount.toLocaleString()}</span>
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${s.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                            {s.status}
                        </span>
                    </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm">
                <table className="w-full text-left">
                    <thead className="bg-stone-50 border-b border-stone-200">
                        <tr>
                            <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400">Student</th>
                            <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400">Institution</th>
                            <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400">Amount</th>
                            <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400">Status</th>
                            <th className="px-6 py-4"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                        {filtered.map((s) => (
                            <tr key={s.id} className="hover:bg-stone-50/50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="font-bold text-gray-900 text-sm">{s.name}</div>
                                    <div className="text-[10px] text-gray-400">{s.program}</div>
                                </td>
                                <td className="px-6 py-4 text-xs font-bold text-gray-600">{s.university}</td>
                                <td className="px-6 py-4 text-xs font-black text-gray-900">PKR {s.amount.toLocaleString()}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${s.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                                        {s.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button onClick={() => deleteStudent(s.id)} className="text-stone-300 hover:text-red-500 transition-colors">✕</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
          )}
        </section>
      </div>

      {showAdd && (
        <div className="fixed inset-0 z-[60] bg-forest-dark/40 backdrop-blur-sm flex justify-center items-center p-5">
          <div className="bg-white p-8 rounded-3xl w-full max-w-md shadow-2xl border border-white/20 animate-in fade-in zoom-in duration-300">
            <div className="text-center mb-6">
                <div className="text-3xl mb-2">➕</div>
                <h2 className="text-2xl font-black text-gray-900">Add Student</h2>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">New Beneficiary record</p>
            </div>

            <form onSubmit={handleAdd} className="space-y-3">
              {["name", "university", "program", "city"].map((field) => (
                <input
                  key={field}
                  name={field}
                  value={form[field]}
                  placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                  required
                  className="w-full p-3 border border-stone-200 rounded-xl outline-none focus:ring-2 focus:ring-forest/10 text-sm font-semibold"
                  onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                />
              ))}

              <div className="grid grid-cols-2 gap-3">
                <input type="number" name="year" value={form.year} placeholder="Year" required className="p-3 border border-stone-200 rounded-xl outline-none focus:ring-2 focus:ring-forest/10 text-sm font-semibold" onChange={(e) => setForm({ ...form, year: e.target.value })} />
                <input type="number" name="amount" value={form.amount} placeholder="Amount" required className="p-3 border border-stone-200 rounded-xl outline-none focus:ring-2 focus:ring-forest/10 text-sm font-semibold" onChange={(e) => setForm({ ...form, amount: e.target.value })} />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <input type="number" name="gpa" step="0.01" value={form.gpa} placeholder="GPA" required className="p-3 border border-stone-200 rounded-xl outline-none focus:ring-2 focus:ring-forest/10 text-sm font-semibold" onChange={(e) => setForm({ ...form, gpa: e.target.value })} />
                <select name="status" value={form.status} className="p-3 border border-stone-200 rounded-xl outline-none focus:ring-2 focus:ring-forest/10 text-sm font-semibold bg-white" onChange={(e) => setForm({ ...form, status: e.target.value })}>
                  <option value="Active">Active</option>
                  <option value="Pending">Pending</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              <div className="flex gap-3 mt-6">
                <button type="button" onClick={() => setShowAdd(false)} className="flex-1 border-2 border-stone-200 py-3 rounded-xl font-bold text-gray-400 hover:text-gray-600 transition-colors">Cancel</button>
                <button type="submit" className="flex-[2] bg-forest-dark text-white py-3 rounded-xl font-bold shadow-lg hover:bg-forest transition-all">Create Record</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
