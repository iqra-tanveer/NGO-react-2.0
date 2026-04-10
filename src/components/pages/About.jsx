import React from "react";
import Navbar from "../layouts/Navbar";
import Footer from "../layouts/Footer";

const About = () => {
  return (
    <>
      <Navbar />

      <div className="font-outfit bg-cream text-gray-800 flex flex-col min-h-screen">
        <section className="bg-gradient-to-br from-forest-dark via-forest to-forest-light text-white py-24 text-center">
          <div className="max-w-2xl mx-auto px-5">
            <p className="text-amber-light text-xs font-bold tracking-[0.2em] uppercase mb-3">Our Story</p>
            <h1 className="text-5xl md:text-6xl font-black leading-tight mb-5">
              About <span className="text-amber-light">Shajar</span>
            </h1>
            <p className="text-white/80 text-lg leading-relaxed">
              A modern non-profit initiative focused on empowering individuals through education and financial support.
            </p>
          </div>
        </section>

        <section className="bg-cream py-20">
          <div className="max-w-6xl mx-auto px-5 grid md:grid-cols-2 gap-6">
            <div className="bg-white p-8 rounded-2xl border border-stone-200 hover:shadow-lg transition-all duration-300">
              <div className="text-3xl mb-4">🎯</div>
              <h3 className="text-xl font-black text-gray-900 mb-3">Our Mission</h3>
              <p className="text-gray-500 leading-relaxed">
                To provide interest-free financial assistance and scholarships to deserving individuals, ensuring talent never goes to waste because of financial hardship.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-stone-200 hover:shadow-lg transition-all duration-300">
              <div className="text-3xl mb-4">🌟</div>
              <h3 className="text-xl font-black text-gray-900 mb-3">Our Vision</h3>
              <p className="text-gray-500 leading-relaxed">
                A world where financial hardship never limits education and growth. Every deserving student gets the chance they deserve.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="max-w-4xl mx-auto px-5">
            <div className="text-center mb-12">
              <span className="text-xs font-bold tracking-[0.18em] uppercase text-amber">Milestones</span>
              <h2 className="text-4xl font-black text-gray-900 mt-2">Our Journey</h2>
            </div>
            <div className="space-y-6">
              {[
                { date: 'Jan 2026', title: 'January 2026', desc: 'Shajar Hope Alliance was founded with a mission to help deserving students.' },
                { date: 'Mar 2026', title: 'March 2026', desc: 'Reached the milestone of 100 verified students funded through scholarships.' },
                { date: 'Jun 2026', title: 'June 2026 — Upcoming', desc: 'Global donor portal launch — connecting diaspora donors worldwide.' }
              ].map((m, idx) => (
                <div key={idx} className="flex gap-5 items-start bg-cream border border-stone-200 rounded-2xl p-6">
                  <div className={`w-11 h-11 rounded-full ${idx === 2 ? 'bg-amber' : 'bg-forest-dark'} text-white font-black text-sm flex items-center justify-center shrink-0`}>{m.date.split(' ')[0]}</div>
                  <div>
                    <h4 className="font-black text-gray-900 mb-1">{m.title}</h4>
                    <p className="text-sm text-gray-500 leading-relaxed">{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="max-w-6xl mx-auto px-5 text-center">
            <div className="mb-12">
              <span className="text-xs font-bold tracking-[0.18em] uppercase text-amber">People</span>
              <h2 className="text-4xl font-black text-gray-900 mt-2">Our Team</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { name: 'Iqra Tanveer', role: 'Founder' },
                { name: 'Ayesha Mehmood', role: 'Co-Founder' },
                { name: 'Nadir Latif Butt', role: 'Co-Founder' },
                { name: 'Mahin Kashif', role: 'Finance Coordinator' }
              ].map((member, idx) => (
                <div key={idx}>
                  <div className="text-5xl mb-3">{idx === 2 ? '👨‍💼' : '👩‍💼'}</div>
                  <h4 className="font-black text-gray-900">{member.name}</h4>
                  <p className="text-sm text-gray-500 mt-1">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
};

export default About;
