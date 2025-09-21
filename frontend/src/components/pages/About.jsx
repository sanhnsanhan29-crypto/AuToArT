// // // import React from "react";
// // // import {
// // //   Monitor,
// // //   Headphones,
// // //   Mouse,
// // //   Keyboard,
// // //   Gamepad2,
// // //   ShoppingCart,
// // //   Users,
// // //   Award,
// // //   Target,
// // //   Zap,
// // // } from "lucide-react";
// // // import { Link } from "react-router-dom";

// // // const About = () => {
// // //   const products = [
// // //     { icon: Mouse, name: "Gaming Mice" },
// // //     { icon: Keyboard, name: "Gaming Keyboards" },
// // //     { icon: Monitor, name: "Gaming Monitors" },
// // //     { icon: Headphones, name: "Gaming Headsets" },
// // //     { icon: Gamepad2, name: "Controllers & Consoles" },
// // //   ];

// // //   const stats = [
// // //     { number: "50K+", label: "Happy Gamers", icon: Users },
// // //     { number: "1000+", label: "Gaming Products", icon: ShoppingCart },
// // //     { number: "5 Years", label: "Gaming Excellence", icon: Award },
// // //     { number: "24/7", label: "Gaming Support", icon: Zap },
// // //   ];

// // //   return (
// // //     <div className="min-h-screen bg-black text-white">
// // //       {/* Hero Section */}
// // //       <section className="relative py-20 px-4 overflow-hidden ">
// // //         <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black"></div>
// // //         <div className="absolute inset-0 opacity-10">
// // //           <div className="absolute top-20 left-10 w-32 h-32 border border-green-500 rotate-45"></div>
// // //           <div className="absolute top-40 right-20 w-24 h-24 border border-green-500 rotate-12"></div>
// // //           <div className="absolute bottom-20 left-1/4 w-40 h-40 border border-green-500 rounded-full"></div>
// // //         </div>

// // //         <div className="relative max-w-6xl mx-auto text-center">
// // //           <div className="inline-block p-3 bg-green-500 bg-opacity-20 rounded-full mb-6">
// // //             <Target className="w-12 h-12 text-black" />
// // //           </div>
// // //           <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-green-500 bg-clip-text text-transparent">
// // //             Level Up Your Game
// // //           </h1>
// // //           <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
// // //             Welcome to the ultimate destination for premium gaming accessories.
// // //             We're passionate gamers who understand what it takes to dominate the
// // //             battlefield.
// // //           </p>
// // //         </div>
// // //       </section>

// // //       {/* Mission Section */}
// // //       <section className="py-16 px-4 bg-gradient-to-r from-gray-900 to-black">
// // //         <div className="max-w-6xl mx-auto">
// // //           <div className="grid md:grid-cols-2 gap-12 items-center">
// // //             <div>
// // //               <h2 className="text-4xl font-bold mb-6 text-green-500">
// // //                 Our Mission
// // //               </h2>
// // //               <p className="text-gray-300 text-lg leading-relaxed mb-6">
// // //                 We believe every gamer deserves the best equipment to unleash
// // //                 their full potential. Our mission is to provide top-tier gaming
// // //                 accessories that enhance performance, comfort, and style.
// // //               </p>
// // //               <p className="text-gray-300 text-lg leading-relaxed">
// // //                 From competitive esports athletes to casual weekend warriors,
// // //                 we're here to elevate your gaming experience with cutting-edge
// // //                 technology and innovative design.
// // //               </p>
// // //             </div>
// // //             <div className="relative">
// // //               <div className="bg-gradient-to-br from-green-500 to-green-600 p-8 rounded-2xl transform rotate-3 shadow-2xl">
// // //                 <div className="bg-black p-6 rounded-xl transform -rotate-3">
// // //                   <Zap className="w-16 h-16 text-green-500 mb-4 mx-auto" />
// // //                   <h3 className="text-2xl font-bold text-center text-white mb-2">
// // //                     Game Changing Quality
// // //                   </h3>
// // //                   <p className="text-gray-300 text-center">
// // //                     Premium accessories for premium performance
// // //                   </p>
// // //                 </div>
// // //               </div>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       </section>

// // //       {/* Products Grid */}
// // //       <section className="py-16 px-4">
// // //         <div className="max-w-6xl mx-auto">
// // //           <h2 className="text-4xl font-bold text-center mb-12 text-green-500">
// // //             What We Offer
// // //           </h2>
// // //           <div className="grid md:grid-cols-3 lg:grid-cols-5  gap-6 justify-items-center">
// // //             {products.map((product, index) => {
// // //               const IconComponent = product.icon;
// // //               return (
// // //                 <div
// // //                   key={index}
// // //                   className="bg-gray-900 border border-gray-800 rounded-xl p-6 w-50 h-40 flex flex-col column text-center hover:border-green-500 hover:shadow-[0_0_15px_rgba(34,197,94,0.5)] transition-all duration-300 group cursor-pointer"
// // //                 >
// // //                   <IconComponent className="w-12 h-12 text-green-500 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
// // //                   <h3 className="text-white font-semibold text-left">
// // //                     {product.name}
// // //                   </h3>
// // //                 </div>
// // //               );
// // //             })}
// // //           </div>

// // //           <div className="mt-12 text-center">
// // //             <p className="text-gray-300 text-lg max-w-4xl mx-auto">
// // //               <span className="text-green-500 font-semibold">
// // //                 Gaming Mice • Gaming Keyboards • Gaming Monitors • Gaming
// // //                 Headphones • Mousepads • Laptop Stands • LED Strips • Gaming
// // //                 Consoles • Controllers • Gaming Chairs
// // //               </span>{" "}
// // //               and much more! We stock everything you need to create the perfect
// // //               gaming setup.
// // //             </p>
// // //           </div>
// // //         </div>
// // //       </section>

// // //       {/* Stats Section */}
// // //       {/* <section className="py-16 px-4 bg-gradient-to-r from-black via-gray-900 to-black">
// // //         <div className="max-w-6xl mx-auto">
// // //           <h2 className="text-4xl font-bold text-center mb-12 text-green-500">Gaming by the Numbers</h2>
// // //           <div className="grid md:grid-cols-4 gap-8">
// // //             {stats.map((stat, index) => {
// // //               const IconComponent = stat.icon;
// // //               return (
// // //                 <div key={index} className="text-center group">
// // //                   <div className="bg-green-500 bg-opacity-20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-opacity-30 transition-all duration-300">
// // //                     <IconComponent className="w-10 h-10 text-green-500" />
// // //                   </div>
// // //                   <div className="text-4xl font-bold text-green-500 mb-2">{stat.number}</div>
// // //                   <div className="text-gray-300 font-medium">{stat.label}</div>
// // //                 </div>
// // //               );
// // //             })}
// // //           </div>
// // //         </div>
// // //       </section> */}

// // //       {/* Why Choose Us */}
// // //       <section className="py-16 px-4 mx-10">
// // //         <div className="max-w-6xl mx-auto">
// // //           <h2 className="text-4xl font-bold text-center mb-12 text-green-500">
// // //             Why Gamers Choose Us
// // //           </h2>
// // //           <div className="grid md:grid-cols-3 gap-8">
// // //             <div className="bg-gray-900 border border-gray-800 rounded-xl p-8 hover:border-green-500 hover:shadow-[0_0_15px_rgba(34,197,94,0.5)] transition-all duration-300">
// // //               <div className="w-16 h-16 bg-green-500 bg-opacity-20 rounded-full flex items-center justify-center mb-6">
// // //                 <Award className="w-8 h-8 text-black" />
// // //               </div>
// // //               <h3 className="text-2xl font-bold text-white mb-4">
// // //                 Premium Quality
// // //               </h3>
// // //               <p className="text-gray-300 leading-relaxed">
// // //                 We partner with the world's leading gaming brands to bring you
// // //                 only the highest quality accessories that pro gamers trust.
// // //               </p>
// // //             </div>

// // //             <div className="bg-gray-900 border border-gray-800 rounded-xl p-8 hover:border-green-500 hover:shadow-[0_0_15px_rgba(34,197,94,0.5)] transition-all duration-300">
// // //               <div className="w-16 h-16 bg-green-500 bg-opacity-20 rounded-full flex items-center justify-center mb-6">
// // //                 <Zap className="w-8 h-8 text-black" />
// // //               </div>
// // //               <h3 className="text-2xl font-bold text-white mb-4">
// // //                 Lightning Fast
// // //               </h3>
// // //               <p className="text-gray-300 leading-relaxed">
// // //                 Quick shipping and instant customer support because we know you
// // //                 can't wait to get back in the game.
// // //               </p>
// // //             </div>

// // //             <div className="bg-gray-900 border border-gray-800 rounded-xl p-8 hover:border-green-500 hover:shadow-[0_0_15px_rgba(34,197,94,0.5)] transition-all duration-300">
// // //               <div className="w-16 h-16 bg-green-500 bg-opacity-20 rounded-full flex items-center justify-center mb-6">
// // //                 <Users className="w-8 h-8 text-black" />
// // //               </div>
// // //               <h3 className="text-2xl font-bold text-white mb-4">
// // //                 Gamer Community
// // //               </h3>
// // //               <p className="text-gray-300 leading-relaxed">
// // //                 Built by gamers, for gamers. We understand your needs because we
// // //                 share your passion for gaming excellence.
// // //               </p>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       </section>

// // //       {/* CTA Section */}
// // //       <section className="py-20 px-4 bg-gradient-to-r from-green-500 to-green-600">
// // //         <div className="max-w-4xl mx-auto text-center">
// // //           <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
// // //             Ready to Dominate?
// // //           </h2>
// // //           <p className="text-xl text-black mb-8 opacity-90">
// // //             Join thousands of gamers who've already upgraded their setup with
// // //             our premium accessories.
// // //           </p>
// // //           <div className="flex flex-col sm:flex-row gap-4 justify-center">
// // //             <Link to="/">
// // //               <button className="bg-black text-green-500 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-900 transition-colors duration-300">
// // //                 Shop Gaming Gear
// // //               </button>
// // //             </Link>
// // //             <Link to="/contact">
// // //               <button className="border-2 border-black text-black px-8 py-4 rounded-xl font-bold text-lg hover:bg-black hover:text-green-500 transition-colors duration-300">
// // //                 Contact Us
// // //               </button>
// // //             </Link>
// // //           </div>
// // //         </div>
// // //       </section>
// // //     </div>
// // //   );
// // // };

// // // export default About;



// // import React from "react";
// // import {
// //   Wrench,
// //   Car,
// //   Settings,
// //   Gauge,
// //   Battery,
// //   ShoppingCart,
// //   Users,
// //   Award,
// //   ShieldCheck,
// //   Zap,
// // } from "lucide-react";
// // import { Link } from "react-router-dom";

// // const About = () => {
// //   const products = [
// //     { icon: Wrench, name: "Engine Parts" },
// //     { icon: Settings, name: "Transmission & Gear" },
// //     { icon: Gauge, name: "Brakes & Suspension" },
// //     { icon: Battery, name: "Batteries & Electricals" },
// //     { icon: Car, name: "Body & Accessories" },
// //   ];

// //   return (
// //     <div className="min-h-screen bg-gray-50 text-gray-900">
// //       {/* Hero Section */}
// //       <section className="relative py-20 px-4 overflow-hidden bg-gradient-to-r from-blue-600 to-blue-800 text-white">
// //         <div className="relative max-w-6xl mx-auto text-center">
// //           <div className="inline-block p-3 bg-white/20 rounded-full mb-6">
// //             <Car className="w-12 h-12 text-white" />
// //           </div>
// //           <h1 className="text-5xl md:text-7xl font-bold mb-6">
// //             Drive With Confidence
// //           </h1>
// //           <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed opacity-90">
// //             Your trusted destination for premium vehicle parts and accessories.
// //             Built to last. Designed for performance.
// //           </p>
// //         </div>
// //       </section>

// //       {/* Mission Section */}
// //       <section className="py-16 px-4 bg-white">
// //         <div className="max-w-6xl mx-auto">
// //           <div className="grid md:grid-cols-2 gap-12 items-center">
// //             <div>
// //               <h2 className="text-4xl font-bold mb-6 text-blue-700">
// //                 Our Mission
// //               </h2>
// //               <p className="text-gray-700 text-lg leading-relaxed mb-6">
// //                 Every driver deserves reliable parts to keep their vehicle safe
// //                 and performing at its best. Our mission is to provide
// //                 high-quality automotive products that deliver durability,
// //                 safety, and style.
// //               </p>
// //               <p className="text-gray-700 text-lg leading-relaxed">
// //                 From professional mechanics to car enthusiasts, we’re here to
// //                 fuel your passion with trusted vehicle solutions.
// //               </p>
// //             </div>
// //             <div className="relative">
// //               <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-8 rounded-2xl shadow-xl">
// //                 <div className="bg-white p-6 rounded-xl text-center">
// //                   <ShieldCheck className="w-16 h-16 text-blue-600 mb-4 mx-auto" />
// //                   <h3 className="text-2xl font-bold mb-2">Trusted Quality</h3>
// //                   <p className="text-gray-600">
// //                     Only the best parts for long-lasting performance
// //                   </p>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Products Grid */}
// //       <section className="py-16 px-4 bg-gray-100">
// //         <div className="max-w-6xl mx-auto">
// //           <h2 className="text-4xl font-bold text-center mb-12 text-blue-700">
// //             What We Offer
// //           </h2>
// //           <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6 justify-items-center">
// //             {products.map((product, index) => {
// //               const IconComponent = product.icon;
// //               return (
// //                 <div
// //                   key={index}
// //                   className="bg-white border border-gray-200 rounded-xl p-6 w-52 h-40 flex flex-col text-center hover:border-blue-500 hover:shadow-lg transition-all duration-300 cursor-pointer"
// //                 >
// //                   <IconComponent className="w-12 h-12 text-blue-600 mx-auto mb-4" />
// //                   <h3 className="text-gray-900 font-semibold">
// //                     {product.name}
// //                   </h3>
// //                 </div>
// //               );
// //             })}
// //           </div>

// //           <div className="mt-12 text-center">
// //             <p className="text-gray-700 text-lg max-w-4xl mx-auto">
// //               <span className="text-blue-700 font-semibold">
// //                 Engine • Transmission • Brakes • Suspension • Batteries •
// //                 Electricals • Accessories • Tyres • Body Parts
// //               </span>{" "}
// //               and much more! We stock everything you need for your vehicle.
// //             </p>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Why Choose Us */}
// //       <section className="py-16 px-4 mx-10 bg-white">
// //         <div className="max-w-6xl mx-auto">
// //           <h2 className="text-4xl font-bold text-center mb-12 text-blue-700">
// //             Why Customers Trust Us
// //           </h2>
// //           <div className="grid md:grid-cols-3 gap-8">
// //             <div className="bg-gray-100 border border-gray-200 rounded-xl p-8 hover:border-blue-500 hover:shadow-lg transition-all duration-300">
// //               <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
// //                 <Award className="w-8 h-8 text-blue-700" />
// //               </div>
// //               <h3 className="text-2xl font-bold text-gray-900 mb-4">
// //                 Premium Quality
// //               </h3>
// //               <p className="text-gray-700 leading-relaxed">
// //                 We partner with trusted automotive brands to deliver only the
// //                 best vehicle parts.
// //               </p>
// //             </div>

// //             <div className="bg-gray-100 border border-gray-200 rounded-xl p-8 hover:border-blue-500 hover:shadow-lg transition-all duration-300">
// //               <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
// //                 <Zap className="w-8 h-8 text-blue-700" />
// //               </div>
// //               <h3 className="text-2xl font-bold text-gray-900 mb-4">
// //                 Fast Delivery
// //               </h3>
// //               <p className="text-gray-700 leading-relaxed">
// //                 Quick shipping and responsive support to keep you moving.
// //               </p>
// //             </div>

// //             <div className="bg-gray-100 border border-gray-200 rounded-xl p-8 hover:border-blue-500 hover:shadow-lg transition-all duration-300">
// //               <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
// //                 <Users className="w-8 h-8 text-blue-700" />
// //               </div>
// //               <h3 className="text-2xl font-bold text-gray-900 mb-4">
// //                 Trusted by Customers
// //               </h3>
// //               <p className="text-gray-700 leading-relaxed">
// //                 Built on trust and reliability — thousands of happy drivers rely
// //                 on us for their parts.
// //               </p>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* CTA Section */}
// //       <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
// //         <div className="max-w-4xl mx-auto text-center">
// //           <h2 className="text-4xl md:text-5xl font-bold mb-6">
// //             Ready to Upgrade Your Ride?
// //           </h2>
// //           <p className="text-xl mb-8 opacity-90">
// //             Join thousands of customers who trust us for reliable and premium
// //             vehicle parts.
// //           </p>
// //           <div className="flex flex-col sm:flex-row gap-4 justify-center">
// //             <Link to="/">
// //               <button className="bg-white text-blue-700 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-colors duration-300">
// //                 Shop Vehicle Parts
// //               </button>
// //             </Link>
// //             <Link to="/contact">
// //               <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-blue-700 transition-colors duration-300">
// //                 Contact Us
// //               </button>
// //             </Link>
// //           </div>
// //         </div>
// //       </section>
// //     </div>
// //   );
// // };

// // export default About;


// import React from "react";
// import { Link } from "react-router-dom";
// import {
//   Car,
//   Factory,
//   Package,
//   Clock,
//   Globe,
//   ShieldCheck,
//   Users,
//   Wrench,
// } from "lucide-react";

// const About = () => {
//   return (
//     <div className="min-h-screen bg-white text-gray-900">
//       {/* Story Section */}
//       <section className="py-20 px-6 bg-gray-50 border-b border-gray-200">
//         <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
//           <div>
//             <h1 className="text-5xl font-extrabold mb-6">
//               Built for <span className="text-blue-700">Drivers</span>.  
//               Trusted by <span className="text-orange-500">Mechanics</span>.
//             </h1>
//             <p className="text-lg text-gray-600 leading-relaxed mb-6">
//               At <strong>CtrlHub AutoParts</strong>, we started with a simple goal:  
//               to make high-quality vehicle components accessible to everyone,  
//               from garage hobbyists to large-scale workshops.
//             </p>
//             <p className="text-lg text-gray-600 leading-relaxed">
//               Today, we connect manufacturers and customers across India with  
//               a platform that combines reliability, speed, and unbeatable value.
//             </p>
//           </div>
//           <div className="relative">
//             <img
//               src="/images/garage-team.jpg"
//               alt="Our workshop"
//               className="rounded-2xl shadow-xl"
//             />
//           </div>
//         </div>
//       </section>

//       {/* Timeline */}
//       <section className="py-20 px-6">
//         <div className="max-w-5xl mx-auto">
//           <h2 className="text-4xl font-bold text-center mb-12">
//             Our Journey
//           </h2>
//           <div className="space-y-12 relative border-l-4 border-blue-700 pl-8">
//             {[
//               { year: "2015", title: "Humble Beginnings", desc: "Started as a small garage in Delhi, supplying local workshops with hard-to-find parts." },
//               { year: "2018", title: "First Online Store", desc: "Launched our digital platform to deliver automotive parts nationwide." },
//               { year: "2021", title: "10K Customers", desc: "Crossed 10,000 satisfied customers and partnered with leading brands." },
//               { year: "2025", title: "Future Forward", desc: "Expanding into EV components and smart automotive solutions." },
//             ].map((item, idx) => (
//               <div key={idx} className="relative">
//                 <span className="absolute -left-11 top-0 bg-blue-700 text-white w-20 h-20 flex items-center justify-center font-bold rounded-full shadow-md">
//                   {item.year}
//                 </span>
//                 <h3 className="text-2xl font-semibold mb-2">{item.title}</h3>
//                 <p className="text-gray-600">{item.desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Stats */}
//       <section className="py-20 px-6 bg-blue-700 text-white">
//         <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-10 text-center">
//           {[
//             { icon: Globe, stat: "25+", label: "Cities Served" },
//             { icon: Package, stat: "50K+", label: "Parts Delivered" },
//             { icon: Users, stat: "15K+", label: "Happy Customers" },
//             { icon: ShieldCheck, stat: "99.5%", label: "Quality Success" },
//           ].map((item, idx) => {
//             const Icon = item.icon;
//             return (
//               <div key={idx} className="flex flex-col items-center">
//                 <Icon className="w-12 h-12 mb-4" />
//                 <h3 className="text-4xl font-bold">{item.stat}</h3>
//                 <p className="text-lg opacity-90">{item.label}</p>
//               </div>
//             );
//           })}
//         </div>
//       </section>

//       {/* Team */}
//       <section className="py-20 px-6">
//         <div className="max-w-6xl mx-auto text-center">
//           <h2 className="text-4xl font-bold mb-12">Meet the Team</h2>
//           <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10">
//             {[
//               { name: "Rahul Verma", role: "Founder & CEO", img: "/images/team1.jpg" },
//               { name: "Priya Sharma", role: "Head of Operations", img: "/images/team2.jpg" },
//               { name: "Amit Patel", role: "Lead Engineer", img: "/images/team3.jpg" },
//               { name: "Sara Khan", role: "Customer Success", img: "/images/team4.jpg" },
//             ].map((member, idx) => (
//               <div key={idx} className="bg-white border rounded-xl shadow hover:shadow-lg transition p-6">
//                 <img
//                   src={member.img}
//                   alt={member.name}
//                   className="w-24 h-24 mx-auto rounded-full mb-4 object-cover"
//                 />
//                 <h3 className="text-xl font-semibold">{member.name}</h3>
//                 <p className="text-gray-600">{member.role}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Call To Action */}
//       <section className="py-20 px-6 bg-gray-900 text-white text-center">
//         <div className="max-w-3xl mx-auto">
//           <h2 className="text-4xl font-bold mb-6">Join Our Journey</h2>
//           <p className="text-lg opacity-80 mb-8">
//             Whether you're a driver, mechanic, or distributor, CtrlHub AutoParts is here  
//             to support your passion for vehicles.  
//           </p>
//           <Link to="/contact">
//             <button className="bg-blue-700 hover:bg-blue-600 px-8 py-4 rounded-lg font-semibold transition">
//               Get In Touch
//             </button>
//           </Link>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default About;


import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Car,
  Factory,
  Package,
  Clock,
  Globe,
  ShieldCheck,
  Users,
  Wrench,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-100 text-gray-900">
      {/* Hero / Story Section */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <h1 className="text-6xl font-extrabold mb-6 leading-tight">
              <span className="text-blue-700">Innovation</span> on Wheels,
              <br />
              <span className="text-orange-500">Trust</span> on Roads.
            </h1>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              <strong>CtrlHub AutoParts</strong> was born from the idea of
              simplifying access to reliable vehicle parts. From small garages
              to large distributors, we empower everyone with quality and speed.
            </p>
            <p className="text-lg text-gray-600">
              Today, we are a nationwide network connecting drivers, mechanics,
              and brands with solutions that keep India moving.
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -top-10 -left-10 w-72 h-72 bg-blue-200 rounded-full blur-3xl opacity-40"></div>
            <div className="absolute bottom-0 -right-10 w-64 h-64 bg-orange-200 rounded-full blur-2xl opacity-30"></div>
            {/* <img
              src="/images/productimages/Gemini_Generated_Image_rkm7d6rkm7d6rkm7.png"
              alt="Our workshop"
              className="relative rounded-3xl shadow-2xl z-10 border-8 border-white"
            /> */}
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 px-6 bg-white">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          <h2 className="text-4xl font-bold text-center mb-16">
            Our Milestones
          </h2>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-700 to-orange-500"></div>
            <div className="space-y-20">
              {[
                {
                  year: "2015",
                  title: "Humble Start",
                  desc: "Launched as a small garage in Delhi serving local workshops.",
                },
                {
                  year: "2018",
                  title: "Going Digital",
                  desc: "Opened our first e-commerce store to deliver nationwide.",
                },
                {
                  year: "2021",
                  title: "10K+ Customers",
                  desc: "Achieved customer trust across India with top manufacturers.",
                },
                {
                  year: "2025",
                  title: "EV Ready",
                  desc: "Expanding into smart EV components and future-ready solutions.",
                },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  className={`relative w-full md:w-1/2 ${
                    idx % 2 === 0 ? "ml-auto pr-10" : "mr-auto pl-10"
                  }`}
                >
                  <div className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-lg transition">
                    <h3 className="text-2xl font-semibold mb-2 text-blue-700">
                      {item.year} — {item.title}
                    </h3>
                    <p className="text-gray-600">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="py-24 px-6 bg-gradient-to-r from-blue-700 to-blue-900 text-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-10 text-center">
          {[
            { icon: Globe, stat: "25+", label: "Cities Served" },
            { icon: Package, stat: "50K+", label: "Parts Delivered" },
            { icon: Users, stat: "15K+", label: "Happy Customers" },
            { icon: ShieldCheck, stat: "99.5%", label: "Quality Success" },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-8 hover:bg-white/20 transition"
              >
                <Icon className="w-12 h-12 mb-4 mx-auto" />
                <h3 className="text-4xl font-bold">{item.stat}</h3>
                <p className="text-lg opacity-90">{item.label}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Team
      <section className="py-24 px-6 bg-gray-50">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="max-w-6xl mx-auto text-center"
        >
          <h2 className="text-4xl font-bold mb-16">Our Leadership</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10">
            {[
              {
                name: "Rahul Verma",
                role: "Founder & CEO",
                img: "/images/team1.jpg",
              },
              {
                name: "Priya Sharma",
                role: "Head of Operations",
                img: "/images/team2.jpg",
              },
              {
                name: "Amit Patel",
                role: "Lead Engineer",
                img: "/images/team3.jpg",
              },
              {
                name: "Sara Khan",
                role: "Customer Success",
                img: "/images/team4.jpg",
              },
            ].map((member, idx) => (
              <motion.div
                key={idx}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="group bg-white rounded-2xl shadow hover:shadow-xl transition overflow-hidden"
              >
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold">{member.name}</h3>
                  <p className="text-gray-600">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section> */}

      {/* Call To Action */}
      <section className="py-24 px-6 bg-gradient-to-r from-orange-500 to-red-500 text-white text-center">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-5xl font-extrabold mb-6">Join Our Drive</h2>
          <p className="text-lg opacity-90 mb-8">
            From passionate drivers to professional mechanics, we’re building
            the future of automotive parts together. Let’s move forward.
          </p>
          <Link to="/support">
            <button className="bg-white text-blue-700 px-10 py-4 rounded-xl font-semibold hover:bg-gray-100 transition">
              Get In Touch
            </button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
};

export default About;
