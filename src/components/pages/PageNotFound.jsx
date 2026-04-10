import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../layouts/Navbar';
import Footer from '../layouts/Footer';

const PageNotFound = () => {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <div className="flex-1 flex flex-col items-center justify-center p-5 text-center bg-cream">
                <div className="text-9xl font-black text-forest-dark mb-4">404</div>
                <h1 className="text-3xl font-black text-gray-900 mb-6">Oops! Page Not Found</h1>
                <p className="text-gray-500 max-w-md mx-auto mb-8 leading-relaxed">
                    The page you are looking for doesn't exist or has been moved. 
                    Let's get you back on track to making an impact.
                </p>
                <Link to="/" className="bg-forest text-white font-bold px-8 py-3.5 rounded-xl shadow-lg hover:bg-forest-dark transition-all duration-200">
                    Back to Home
                </Link>
            </div>
            <Footer />
        </div>
    );
};

export default PageNotFound;
