import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../../../assets/img/logo.png';

const Footer = () => {
  return (
    <footer className="group bg-[#111a0f] text-[#8fa889] py-16 border-t border-white/5 mt-auto">
      <div className="max-w-6xl mx-auto px-5 grid md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <img src={logo} alt="Shajar Logo" className="w-10 h-10 object-contain brightness-0 invert opacity-70" />
            <div>
              <div className="text-white font-black text-lg leading-tight">SHAJAR</div>
              <div className="text-amber text-[0.6rem] font-bold tracking-widest uppercase">Hope Alliance</div>
            </div>
          </div>
          <p className="text-sm leading-relaxed">
            Empowering education through generosity and total transparency. We build the future by supporting students today.
          </p>
        </div>

        <div>
          <h4 className="text-white text-xs font-bold tracking-widest uppercase mb-4">Navigate</h4>
          <div className="flex flex-col gap-2.5">
            <Link to="/" className="text-sm hover:text-white transition-colors">Home</Link>
            <Link to="/about" className="text-sm hover:text-white transition-colors">About Us</Link>
            <Link to="/contact" className="text-sm hover:text-white transition-colors">Contact</Link>
            <Link to="/students" className="text-sm hover:text-white transition-colors">Students</Link>
          </div>
        </div>

        <div>
          <h4 className="text-white text-xs font-bold tracking-widest uppercase mb-4">Account</h4>
          <div className="flex flex-col gap-2.5">
            <Link to="/signup" className="text-sm hover:text-white transition-colors">Sign Up</Link>
            <Link to="/signin" className="text-sm hover:text-white transition-colors">Sign In</Link>
          </div>
        </div>

        <div>
          <h4 className="text-white text-xs font-bold tracking-widest uppercase mb-4">Legal</h4>
          <div className="flex flex-col gap-2.5">
            <a href="#" className="text-sm hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-sm hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="text-sm hover:text-white transition-colors">Transparency Report</a>
          </div>
        </div>
      </div>
      
      <div className="max-w-6xl mx-auto px-5 mt-10 pt-6 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-2 text-xs">
        <span>© 2026 Shajar Hope Alliance. All rights reserved.</span>
        <span>Empowering One Life, One Step at a Time</span>
      </div>
    </footer>
  );
};

export default Footer;
