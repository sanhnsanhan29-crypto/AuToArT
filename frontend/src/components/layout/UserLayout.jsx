// import React, { useEffect, useState } from 'react';
// import Navbar from '../commen/Navbar';
// import Footer from '../commen/Footer';
// import { Outlet } from 'react-router-dom';

// const UserLayout = () => {
//   const [showNavbar, setShowNavbar] = useState(true);
//   const [lastScrollY, setLastScrollY] = useState(0);

//   const handleScroll = () => {
//     const currentScrollY = window.scrollY;

//     if (currentScrollY > lastScrollY && currentScrollY > 100) {
//       // Scrolling down
//       setShowNavbar(false);
//     } else {
//       // Scrolling up
//       setShowNavbar(true);
//     }

//     setLastScrollY(currentScrollY);
//   };

//   // useEffect(() => {
//   //   window.addEventListener('scroll', handleScroll);
//   //   return () => window.removeEventListener('scroll', handleScroll);
//   // }, [lastScrollY]);

//   return (
//     <>
//       {/* Fixed + Hide-on-Scroll Navbar */}
//       <header
//         className={` top-0 left-0 right-0 z-50 transition-transform duration-300
//           bg-black text-white border-b-4 border-[#00FF00]`}
//       >
//         <Navbar />
//       </header>

//       {/* Space for fixed navbar */}
//       <main className="">
//         <Outlet />
//       </main>

//       <Footer />
//     </>
//   );
// };

// export default UserLayout;


import React, { useEffect, useState } from "react";
import Navbar from "../commen/Navbar";
import Footer from "../commen/Footer";
import { Outlet } from "react-router-dom";

const UserLayout = () => {
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const handleScroll = () => {
    const currentScrollY = window.scrollY;

    if (currentScrollY > lastScrollY && currentScrollY > 80) {
      setShowNavbar(false); // Hide navbar
    } else {
      setShowNavbar(true); // Show navbar
    }

    setLastScrollY(currentScrollY);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-white via-gray-50 to-gray-100">
      {/* Navbar */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300
          ${showNavbar ? "translate-y-0" : "-translate-y-full"}
          bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <Navbar />
        </div>
      </header>

      {/* Page Content */}
      <main className="flex-1 pt-24 px-6 max-w-7xl mx-auto w-full">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 shadow-inner">
        <div className="max-w-7xl mx-auto px-6">
          <Footer />
        </div>
      </footer>
    </div>
  );
};

export default UserLayout;
