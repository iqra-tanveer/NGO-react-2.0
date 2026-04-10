import React, { useEffect, useState } from 'react';
import Navbar from '../layouts/Navbar';
import Footer from '../layouts/Footer';
import logo from '../../../assets/img/logo.png';
import { Link } from 'react-router-dom';
import ReadingCounter from '../views/homeViews/ReadingCounter';

const HomePage = () => {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add('visible');
      });
    }, { threshold: 0.12 });
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const [activeFaq, setActiveFaq] = useState(0);

  const faqs = [
    { q: "How does Shajar ensure 100% of donations reach students?", a: "All operational costs are privately funded by our founding team. Donations are wired directly to university finance offices, never personal accounts." },
    { q: "Who is eligible for a scholarship or loan?", a: "Any enrolled university student facing genuine financial hardship can apply. We verify academic records and family income through an independent review process." },
    { q: "Can I donate anonymously?", a: "Absolutely. Many donors prefer anonymity. Students only know that a generous supporter funded them — your identity is fully protected." },
    { q: "How do interest-free loans work?", a: "Loans are Qarz-e-hasana style — zero interest, flexible repayment after graduation. Students repay the exact amount they received." },
  ];

  return (
    <>
      <Navbar />
      
      <section className="relative bg-gradient-to-br from-forest-dark via-forest to-forest-light text-white py-28 overflow-hidden text-center">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-forest-light/30 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 max-w-3xl mx-auto px-5">
          <div className="w-24 h-24 rounded-full bg-white/15 backdrop-blur-sm p-2.5 mx-auto mb-6 ring-2 ring-white/20">
            <img src={logo} alt="Shajar" className="w-full h-full object-contain brightness-0 invert" />
          </div>
          <p className="text-amber-light text-xs font-bold tracking-[0.2em] uppercase mb-3">Non-Profit Initiative</p>
          <h1 className="text-5xl md:text-6xl font-black leading-tight mb-5">
            Empowering <span className="text-amber-light">One Life</span>,<br />One Step at a Time
          </h1>
          <p className="text-white/80 text-lg leading-relaxed mb-8 max-w-xl mx-auto">
            Shajar Hope Alliance connects generous donors with deserving students,
            providing interest-free financial support and scholarships.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/contact" className="bg-amber hover:bg-amber-light text-white font-bold px-8 py-3.5 rounded-xl shadow-lg transition-all duration-200">Apply for Support</Link>
            <Link to="/about" className="bg-white/15 hover:bg-white/25 text-white font-bold px-8 py-3.5 rounded-xl border border-white/30 transition-all duration-200">Learn More</Link>
          </div>
        </div>
      </section>

      <section className="bg-cream py-12">
        <div className="max-w-6xl mx-auto px-5">
            <ReadingCounter />
        </div>
      </section>

      <section className="bg-white border-b border-stone-100 py-8">
        <div className="max-w-6xl mx-auto px-5 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="reveal">
            <div className="text-4xl font-black text-forest-dark">100<sup className="text-amber text-xl">%</sup></div>
            <div className="text-xs font-bold tracking-widest uppercase text-gray-400 mt-1">Donations to Students</div>
          </div>
          <div className="reveal">
            <div className="text-4xl font-black text-forest-dark">45<sup className="text-amber text-xl">+</sup></div>
            <div className="text-xs font-bold tracking-widest uppercase text-gray-400 mt-1">Universities Reached</div>
          </div>
          <div className="reveal">
            <div className="text-4xl font-black text-forest-dark">10k<sup className="text-amber text-xl">+</sup></div>
            <div className="text-xs font-bold tracking-widest uppercase text-gray-400 mt-1">Volunteer Hours</div>
          </div>
          <div className="reveal">
            <div className="text-4xl font-black text-forest-dark">$2M<sup className="text-amber text-xl">+</sup></div>
            <div className="text-xs font-bold tracking-widest uppercase text-gray-400 mt-1">Scholarships Granted</div>
          </div>
        </div>
      </section>

      <section className="bg-cream py-20">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-gray-900 mt-2">How Shajar Works</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="reveal bg-white border border-stone-200 rounded-2xl p-8 text-center hover shadow-lg transition-all">
                <div className="w-11 h-11 rounded-full bg-forest-dark text-white font-black text-lg flex items-center justify-center mx-auto mb-4">{n}</div>
                <h3 className="text-lg font-black text-gray-900 mb-2">{n === 1 ? 'Apply' : n === 2 ? 'Verify' : 'Fund'}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {n === 1 ? 'Describe your financial situation.' : n === 2 ? 'We vet each application.' : 'Donors pay institutions directly.'}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-5 text-center">
            <h2 className="text-4xl font-black text-gray-900 mb-12">Choose Your Impact</h2>
            <div className="grid md:grid-cols-3 gap-6">
                {['Seedling', 'Tree', 'Forest'].map((tier, idx) => (
                    <div key={tier} className={`reveal border rounded-2xl p-8 text-center transition-all ${idx === 1 ? 'border-2 border-forest shadow-xl scale-[1.03]' : 'border-stone-200 bg-cream'}`}>
                        {idx === 1 && <span className="bg-forest text-white text-xs font-bold px-4 py-1 rounded-full mb-4 inline-block">MOST POPULAR</span>}
                        <h4 className="text-xs font-bold tracking-widest uppercase text-gray-400 mb-2">{tier}</h4>
                        <div className="text-4xl font-black text-forest-dark mb-6">${idx === 0 ? '25' : idx === 1 ? '100' : '500'}</div>
                        <Link to="/contact" className={`block w-full py-3 font-bold rounded-xl text-sm ${idx === 1 ? 'bg-forest text-white' : 'border-2 border-forest text-forest'}`}>
                            Donate ${idx === 0 ? '25' : idx === 1 ? '100' : '500'}
                        </Link>
                    </div>
                ))}
            </div>
        </div>
      </section>

      <section className="bg-cream py-20">
        <div className="max-w-3xl mx-auto px-5">
          <h2 className="text-4xl font-black text-gray-900 text-center mb-12">Frequently Asked</h2>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <div key={i} className="border border-stone-200 rounded-xl overflow-hidden bg-white">
                <button onClick={() => setActiveFaq(activeFaq === i ? -1 : i)} className="w-full flex justify-between items-center px-5 py-4 font-bold text-sm text-left">
                  <span>{f.q}</span>
                  <span className={`transition-transform ${activeFaq === i ? 'rotate-180' : ''}`}>▼</span>
                </button>
                {activeFaq === i && <div className="px-5 py-4 text-sm text-gray-500 border-t border-stone-100">{f.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default HomePage;
