// // // // // import React from "react";
// // // // // import heroImg from "/images/Keyboard2.jpg";
// // // // // import { Link } from "react-router-dom";

// // // // // const Hero = () => {
// // // // //   return (
// // // // //     <section className="relative">
// // // // //       <img
// // // // //         src={heroImg}
// // // // //         alt=""
// // // // //         className="w-full h-[400px]
// // // // //          md-h-[600px] lg:h-[750px] object-cover
// // // // //          "
// // // // //       />
// // // // //       <div
// // // // //         className="absolute pb-10 inset-0 bg-blac flex items-center
// // // // //          justify-center"
// // // // //       >
// // // // //         <div className="text-center text--500 pb-0 lg:pb-30 p-6 ">
// // // // //           {/* <h6 className="md:text-3xl font-bold sm:text-3xl">WELCOME TO </h6> */}
// // // // //           <h1
// // // // //             className="text-5xl sm:text-3xl md:text-6xl lg:text-8xl font-bold tracking-tighter
// // // // //             uppercase mb-4 animate-gradient-text drop-shadow-lg "
// // // // //           >
// // // // //             Build Your Arena <br /> 
// // // // //           </h1>
          

// // // // //           <p className="text-md  tracking-tighter font-medium md:text-xl mb-6">
// // // // //             Explore our gaming accessories with fast world wide shipping
// // // // //           </p>
// // // // //           <Link
// // // // //             to="/collections/all"
// // // // //             className="bg-gray-
// // // // //              hover:text-[#00ff00] hover:bg-transparent  border border-[#00ff00] rounded-[-7px] p-3
// // // // //             text-lg bg-[#00ff00] text-gray-950 transform transition-colors duration-300 ease-in-out "
// // // // //           >
// // // // //             Shop Now
// // // // //           </Link>
// // // // //         </div>
// // // // //       </div>
// // // // //     </section>
// // // // //   );
// // // // // };

// // // // // export default Hero;




// // // import React from "react";
// // // import heroImg from "/images/Gemini_Generated_Image_rkm7d6rkm7d6rkm7.png"; // ✅ ensure path is correct
// // // import { Link } from "react-router-dom";
// // // import { motion } from "framer-motion";

// // // const Hero = () => {
// // //   return (
// // //     <section className="relative w-full">
// // //       {/* Background Image */}
// // //       <img
// // //         src={heroImg}
// // //         alt="Hero Banner"
// // //         className="w-full h-[450px] md:h-[650px] lg:h-[750px] object-cover"
// // //       />

// // //       {/* Overlay */}
// // //       <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70 flex items-center justify-center">
// // //         <div className="text-center text-white px-6 max-w-4xl">
// // //           {/* Small Intro Text */}
// // //           <motion.p
// // //             className="uppercase tracking-widest text-sm md:text-base text-gray-300 mb-2"
// // //             initial={{ opacity: 0, y: -20 }}
// // //             animate={{ opacity: 1, y: 0 }}
// // //             transition={{ duration: 0.6 }}
// // //           >
// // //             Upgrade Your Gaming Experience
// // //           </motion.p>

// // //           {/* Main Heading */}
// // //           <motion.h1
// // //             className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-4"
// // //             initial={{ opacity: 0, y: 40 }}
// // //             animate={{ opacity: 1, y: 0 }}
// // //             transition={{ duration: 0.8, delay: 0.2 }}
// // //           >
// // //             Build Your <span className="text-[#16F467]">Ultimate Setup</span>
// // //           </motion.h1>

// // //           {/* Sub Heading */}
// // //           <motion.p
// // //             className="text-base md:text-lg text-gray-200 mb-8"
// // //             initial={{ opacity: 0 }}
// // //             animate={{ opacity: 1 }}
// // //             transition={{ duration: 0.8, delay: 0.4 }}
// // //           >
// // //             Discover the latest parts, accessories, and gadgets to power your arena.
// // //             Fast worldwide shipping & premium quality guaranteed.
// // //           </motion.p>

// // //           {/* CTA Buttons */}
// // //           <motion.div
// // //             className="flex justify-center gap-4"
// // //             initial={{ opacity: 0, scale: 0.9 }}
// // //             animate={{ opacity: 1, scale: 1 }}
// // //             transition={{ duration: 0.6, delay: 0.6 }}
// // //           >
// // //             <Link
// // //               to="/collections/all"
// // //               className="bg-[#16F467] text-black font-semibold px-6 py-3 rounded-md text-lg shadow-lg hover:bg-transparent hover:text-[#16F467] border border-[#16F467] transition duration-300"
// // //             >
// // //               Shop Now
// // //             </Link>
// // //             <Link
// // //               to="/about"
// // //               className="bg-white/10 text-white font-semibold px-6 py-3 rounded-md text-lg border border-white hover:bg-white hover:text-black transition duration-300"
// // //             >
// // //               Learn More
// // //             </Link>
// // //           </motion.div>
// // //         </div>
// // //       </div>
// // //     </section>
// // //   );
// // // };

// // // export default Hero;
// //  import React from "react";
// // import { Link } from "react-router-dom";
// // import { motion } from "framer-motion";

// // const Hero = () => {
// //   return (
// //     <section className="relative w-full h-[450px] md:h-[650px] lg:h-[750px] overflow-hidden">
// //       {/* ✅ Background Image as div */}
// //       <div
// //         className="absolute inset-0 bg-cover bg-center"
// //         style={{
// //           backgroundImage: "url('/images/Gemini_Generated_Image_uxvgoguxvgoguxvg.png')",
// //         }}
// //       ></div>

// //       {/* ✅ Overlay */}
// //       <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70 flex items-center justify-center">
// //         <div className="text-center text-white px-6 max-w-4xl">
// //           {/* Small Intro Text */}
// //           <motion.p
// //             className="uppercase tracking-widest text-sm md:text-base text-gray-300 mb-2"
// //             initial={{ opacity: 0, y: -20 }}
// //             animate={{ opacity: 1, y: 0 }}
// //             transition={{ duration: 0.6 }}
// //           >
// //             Upgrade Your Gaming Experience
// //           </motion.p>

// //           {/* Main Heading */}
// //           <motion.h1
// //             className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-4"
// //             initial={{ opacity: 0, y: 40 }}
// //             animate={{ opacity: 1, y: 0 }}
// //             transition={{ duration: 0.8, delay: 0.2 }}
// //           >
// //             Build Your <span className="text-[#16F467]">Ultimate Setup</span>
// //           </motion.h1>

// //           {/* Sub Heading */}
// //           <motion.p
// //             className="text-base md:text-lg text-gray-200 mb-8"
// //             initial={{ opacity: 0 }}
// //             animate={{ opacity: 1 }}
// //             transition={{ duration: 0.8, delay: 0.4 }}
// //           >
// //             Discover the latest parts, accessories, and gadgets to power your arena.
// //             Fast worldwide shipping & premium quality guaranteed.
// //           </motion.p>

// //           {/* CTA Buttons */}
// //           <motion.div
// //             className="flex justify-center gap-4"
// //             initial={{ opacity: 0, scale: 0.9 }}
// //             animate={{ opacity: 1, scale: 1 }}
// //             transition={{ duration: 0.6, delay: 0.6 }}
// //           >
// //             <Link
// //               to="/collections/all"
// //               className="bg-[#16F467] text-black font-semibold px-6 py-3 rounded-md text-lg shadow-lg hover:bg-transparent hover:text-[#16F467] border border-[#16F467] transition duration-300"
// //             >
// //               Shop Now
// //             </Link>
// //             <Link
// //               to="/about"
// //               className="bg-white/10 text-white font-semibold px-6 py-3 rounded-md text-lg border border-white hover:bg-white hover:text-black transition duration-300"
// //             >
// //               Learn More
// //             </Link>
// //           </motion.div>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // };

// // export default Hero;


// import React from "react";
// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";

// const Hero = () => {
//   return (
//     <section className="relative w-full h-[450px] md:h-[650px] lg:h-[750px] overflow-hidden">
//       {/* ✅ Background Image as div */}
//       <div
//         className="absolute inset-0 bg-cover bg-center"
//         style={{
//           backgroundImage: "url('/images/Gemini_Generated_Image_uxvgoguxvgoguxvg.png')", // replace with your vehicle parts hero image
//         }}
//       ></div>

//       {/* ✅ Overlay */}
//       <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80 flex items-center justify-center">
//         <div className="text-center text-white px-6 max-w-4xl">
//           {/* Small Intro Text */}
//           <motion.p
//             className="uppercase tracking-widest text-sm md:text-base text-gray-300 mb-2"
//             initial={{ opacity: 0, y: -20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//           >
//             Premium Vehicle Parts & Accessories
//           </motion.p>

//           {/* Main Heading */}
//           <motion.h1
//             className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-4"
//             initial={{ opacity: 0, y: 40 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.2 }}
//           >
//             Power Your <span className="text-[#16F467]">Ride</span>  
//           </motion.h1>

//           {/* Sub Heading */}
//           <motion.p
//             className="text-base md:text-lg text-gray-200 mb-8"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ duration: 0.8, delay: 0.4 }}
//           >
//             From engines to accessories — explore high-quality auto parts built to last.  
//             Fast shipping. Trusted by mechanics. Perfect for your next upgrade.  
//           </motion.p>

//           {/* CTA Buttons */}
//           <motion.div
//             className="flex justify-center gap-4"
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 0.6, delay: 0.6 }}
//           >
//             <Link
//               to="/collections/all"
//               className="bg-[#16F467] text-black font-semibold px-6 py-3 rounded-md text-lg shadow-lg hover:bg-transparent hover:text-[#16F467] border border-[#16F467] transition duration-300"
//             >
//               Shop Parts
//             </Link>
//             <Link
//               to="/about"
//               className="bg-white/10 text-white font-semibold px-6 py-3 rounded-md text-lg border border-white hover:bg-white hover:text-black transition duration-300"
//             >
//               Learn More
//             </Link>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;


import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative w-full h-[100vh] overflow-hidden">
      {/* ✅ Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/Gemini_Generated_Image_uxvgoguxvgoguxvg.png')", // replace with your auto parts image
        }}
      ></div>

      {/* ✅ Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black/80 flex items-center justify-center">
        <motion.div
          className="text-center text-white px-6 max-w-4xl"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          {/* Small Intro Text */}
          <motion.p
            className="uppercase tracking-[0.2em] text-sm md:text-base text-gray-300 mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Premium Vehicle Parts & Accessories
          </motion.p>

          {/* Main Heading with gradient animation */}
          <motion.h1
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold mb-6 bg-gradient-to-r from-[#16F467] via-[#00D1FF] to-[#FF007F] bg-clip-text text-transparent animate-gradient"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            Power Your Ride
          </motion.h1>

          {/* Sub Heading */}
          <motion.p
            className="text-base md:text-lg text-gray-200 mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            Engines, brakes, lighting, and accessories — explore high-quality parts
            built to last. Upgrade your ride today with trusted performance.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex justify-center gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            <Link
              to="/collections/all"
              className="bg-[#16F467] text-black font-semibold px-8 py-3 rounded-2xl text-lg shadow-lg hover:bg-transparent hover:text-[#16F467] border border-[#16F467] transition-all duration-300"
            >
              Shop Parts
            </Link>
            <Link
              to="/about"
              className="bg-white/10 text-white font-semibold px-8 py-3 rounded-2xl text-lg border border-white hover:bg-white hover:text-black transition-all duration-300"
            >
              Learn More
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

/* ✅ Add this to your global CSS (e.g., index.css) */
// @keyframes gradientMove {
//   0% { background-position: 0% 50%; }
//   50% { background-position: 100% 50%; }
//   100% { background-position: 0% 50%; }
// }
// .animate-gradient {
//   background-size: 200% 200%;
//   animation: gradientMove 5s ease infinite;
// }
