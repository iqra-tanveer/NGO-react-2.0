import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './components/pages/HomePage';
import About from './components/pages/About';
import Contact from './components/pages/Contact';
import PageNotFound from './components/pages/PageNotFound';
import SignIn from './components/pages/SignInPage';
import SignUp from './components/pages/SignUpPage';
import Students from './components/pages/StudentsPage';

const App = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/students" element={<Students />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </div>
  );
};

export default App;
