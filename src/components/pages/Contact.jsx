import React from "react";
import Navbar from "../layouts/Navbar";
import Footer from "../layouts/Footer";

const Contact = () => {
  return (
    <>
      <Navbar />

      <div className="font-outfit bg-cream text-gray-800 flex flex-col min-h-screen">
        <section className="bg-gradient-to-br from-forest-dark via-forest to-forest-light text-white py-24 text-center">
          <div className="max-w-2xl mx-auto px-5">
            <h1 className="text-5xl md:text-6xl font-black leading-tight mb-5">
              Contact <span className="text-amber-light">Shajar</span>
            </h1>
            <p className="text-white/80 text-lg leading-relaxed">
              Reach out for scholarships, donations, or partnerships.
            </p>
          </div>
        </section>

        <section className="bg-cream py-20 flex-1">
          <div className="max-w-6xl mx-auto px-5 grid md:grid-cols-2 gap-8">
            <div className="flex flex-col gap-4">
              {[
                { icon: '📧', label: 'Email', value: 'support@shajar.org' },
                { icon: '📍', label: 'Location', value: 'Lahore, Pakistan' },
                { icon: '⏰', label: 'Working Hours', value: 'Mon – Fri, 9 AM – 6 PM' }
              ].map((info, idx) => (
                <div key={idx} className="flex gap-4 bg-white p-5 rounded-xl shadow border border-stone-100">
                  <div className="text-xl">{info.icon}</div>
                  <div>
                    <h4 className="font-bold text-gray-900">{info.label}</h4>
                    <p className="text-sm text-gray-500">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white p-8 rounded-xl shadow border border-stone-200">
              <h2 className="text-xl font-bold mb-4">Send Message</h2>
              <form action="https://formspree.io/f/xwvwvlew" method="POST">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <input type="text" name="firstName" placeholder="First Name" required className="p-3 border rounded-lg focus:ring-2 focus:ring-forest/20 outline-none" />
                  <input type="text" name="lastName" placeholder="Last Name" required className="p-3 border rounded-lg focus:ring-2 focus:ring-forest/20 outline-none" />
                </div>
                <input type="email" name="email" placeholder="Email" required className="w-full p-3 border rounded-lg mb-4 focus:ring-2 focus:ring-forest/20 outline-none" />
                <select name="subject" required className="w-full p-3 border rounded-lg mb-4 focus:ring-2 focus:ring-forest/20 outline-none">
                  <option value="">Select Subject</option>
                  <option value="scholarship">Scholarship</option>
                  <option value="donate">Donate</option>
                  <option value="volunteer">Volunteer</option>
                </select>
                <textarea name="message" rows="5" placeholder="Your Message" required className="w-full p-3 border rounded-lg mb-4 focus:ring-2 focus:ring-forest/20 outline-none" />
                <button type="submit" className="w-full bg-forest text-white py-3 rounded-lg font-bold hover:bg-forest-dark transition-colors">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="max-w-6xl mx-auto px-5">
            <iframe
              title="map"
              src="https://www.google.com/maps?q=Lahore&output=embed"
              className="w-full h-[350px] rounded-xl border border-stone-200"
              loading="lazy"
            ></iframe>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
};

export default Contact;
