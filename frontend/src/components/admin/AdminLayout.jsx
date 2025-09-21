// // import React, { useState } from 'react'
// // import { FaBars } from 'react-icons/fa'
// // import AdminSidbar from './AdminSidbar'
// // import { Outlet } from 'react-router-dom'


// // const AdminLayout = () => {
// //   const [isSidebarOpen,setIsSidebarOpen] = useState(false)

// //   const toggleSidebar=()=>{
// //     setIsSidebarOpen(!isSidebarOpen)
// //   }
// //   return (
// //     <div className=' bg-white min-h-screen flex flex-col md:flex-row relative '>
// //       {/* mobile navigation */}
// //       <div className="flex md:hidden p-4 bg-gray-900 text-white z-20">
// //         <button onClick={toggleSidebar}>
// //           <FaBars size={24}/>
// //            </button>
// //            <h1 className=' ml-4 text-xl font-medium '>Admin Dashboard</h1>

// //       </div>

// //       {/* mobile sidebar */}

// //       {isSidebarOpen && (
// //         <div className=' fixed inset-0 z-10 bg-black bg-opacity-50 md:hidden'
// //         onClick={toggleSidebar}>
// //           </div>
// //       )}

// //       {/* sidebar */}

// //       <div className={` bg-gray-900 w-64 border-r border-[#16F467] min-h-screen text-white
// //         absolute md:relative transform ${
// //           isSidebarOpen ? " translate-x-0 " : "-translate-x-full"
// //         } transition-transform duration-300 md:translate-x-0
// //          md:static md:block z-20`}>
// //           {/* sidebar */}
// //           <AdminSidbar/>
// //          </div>

// //          {/* main content */}
// //          <div className="flex-grow p-6 overflow-auto bg-gray-900">
// //           <Outlet/>
// //          </div>
// //     </div>
// //   )
// // }

// // export default AdminLayout
// import React, { useState } from "react";
// import { FaBars } from "react-icons/fa";
// import AdminSidbar from "./AdminSidbar";
// import { Outlet } from "react-router-dom";

// const AdminLayout = () => {
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);

//   const toggleSidebar = () => {
//     setIsSidebarOpen(!isSidebarOpen);
//   };

//   return (
//     <div className="bg-gray-950 min-h-screen flex flex-col md:flex-row relative text-white">
//       {/* Topbar for mobile */}
//       <div className="flex md:hidden p-4 bg-gray-900 text-[#16F467] z-20 shadow-md items-center">
//         <button onClick={toggleSidebar} className="focus:outline-none">
//           <FaBars size={24} />
//         </button>
//         <h1 className="ml-4 text-xl font-semibold tracking-wide">
//           Admin Dashboard
//         </h1>
//       </div>

//       {/* Sidebar Overlay (Mobile only) */}
//       {isSidebarOpen && (
//         <div
//           className="fixed inset-0 z-10 bg-black bg-opacity-60 backdrop-blur-sm md:hidden"
//           onClick={toggleSidebar}
//         ></div>
//       )}

//       {/* Sidebar */}
//       <div
//         className={`bg-gray-900 w-64 border-r border-[#16F467] min-h-screen text-white
//           absolute md:relative transform ${
//             isSidebarOpen ? "translate-x-0" : "-translate-x-full"
//           } transition-transform duration-300 ease-in-out md:translate-x-0
//            md:static md:block z-20`}
//       >
//         <AdminSidbar />
//       </div>

//       {/* Main Content */}
//       <div className="flex-grow p-6 overflow-auto bg-gray-950">
//         <Outlet />
//       </div>
//     </div>
//   );
// };

// export default AdminLayout;
import React, { useState } from "react";
import { FaBars } from "react-icons/fa";
import AdminSidebar from "./AdminSidbar";
import { Outlet } from "react-router-dom";

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col md:flex-row relative text-gray-900">
      {/* Topbar for mobile */}
      <div className="flex md:hidden p-4 bg-white text-gray-900 z-20 shadow-md items-center border-b border-gray-200">
        <button onClick={toggleSidebar} className="focus:outline-none">
          <FaBars size={24} />
        </button>
        <h1 className="ml-4 text-xl font-semibold tracking-wide">
          Admin Dashboard
        </h1>
      </div>

      {/* Sidebar Overlay (Mobile only) */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-10 bg-black bg-opacity-40 backdrop-blur-sm md:hidden"
          onClick={toggleSidebar}
        ></div>
      )}

      {/* Sidebar */}
      <div
        className={`bg-white w-64 border-r border-gray-200 min-h-screen text-gray-800
          absolute md:relative transform ${
            isSidebarOpen ? "translate-x-0" : "-translate-x-full"
          } transition-transform duration-300 ease-in-out md:translate-x-0
           md:static md:block z-20 shadow-md md:shadow-none`}
      >
        <AdminSidebar />
      </div>

      {/* Main Content */}
      <div className="flex-grow p-6 overflow-auto bg-gray-50">
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;
