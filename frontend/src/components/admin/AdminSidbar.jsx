// // import React from "react";
// // import {
// //   FaBoxOpen,
// //   FaClipboardList,
// //   FaSignOutAlt,
// //   FaStore,
// //   FaUser,
// // } from "react-icons/fa";
// // import { useDispatch } from "react-redux";
// // import { Link, NavLink, useNavigate } from "react-router-dom";
// // import { logout } from "../../redux/slices/authSlice";
// // import { clearCart } from "../../redux/slices/cartSlice";

// // const AdminSidbar = () => {
// //   const navigate = useNavigate();
// //   const dispatch = useDispatch();

// //   const handleLogout = () => {
// //     dispatch(logout());
// //     dispatch(clearCart());
// //     navigate("/");
// //   };
// //   return (
// //     <div className=" p-6 ">
// //       <div className="mb-6">
// //         <Link to="/admin" className=" text-2xl font-medium text-[#16F467]">
// //           Ctrlhub
// //         </Link>
// //       </div>
// //       {/* <h2 className=" text-xl font-medium mb-6 text-center text-lime-500">
// //         Admin Dashboard
// //       </h2> */}
// //       <nav className="flex flex-col space-y-2 ">
// //         <NavLink
// //           to="/admin/users"
// //           className={({ isActive }) =>
// //             isActive
// //               ? " bg-gray-800  py-3 px-4 text-[#16F467] rounded flex items-center space-x-2"
// //               : "text-gray-300 hover:bg-gray-800 hover:text-[#16F467] py-3 px-4 rounded flex items-center space-x-2"
// //           }
// //         >
// //           <FaUser />
// //           <span>Users</span>
// //         </NavLink>
// //         <NavLink
// //           to="/admin/products"
// //           className={({ isActive }) =>
// //             isActive
// //               ? " bg-gray-800 text-[#16F467] py-3 px-4 rounded flex items-center space-x-2"
// //               : "text-gray-300 hover:bg-gray-800 hover:text-[#16F467] py-3 px-4 rounded flex items-center space-x-2"
// //           }
// //         >
// //           <FaBoxOpen />
// //           <span>Products</span>
// //         </NavLink>
// //         <NavLink
// //           to="/admin/orders"
// //           className={({ isActive }) =>
// //             isActive
// //               ? " bg-gray-800 text-[#16F467] py-3 px-4 rounded flex items-center space-x-2"
// //               : "text-gray-300 hover:bg-gray-800 hover:text-[#16F467] py-3 px-4 rounded flex items-center space-x-2"
// //           }
// //         >
// //           <FaClipboardList />
// //           <span>Orders</span>
// //         </NavLink>

// //         <NavLink
// //           to="/"
// //           className={({ isActive }) =>
// //             isActive
// //               ? " bg-gray-800 text-[#16F467] py-3 px-4 rounded flex items-center space-x-2"
// //               : "text-gray-300 hover:bg-gray-800 hover:text-[#16F467] py-3 px-4 rounded flex items-center space-x-2"
// //           }
// //         >
// //           <FaStore />
// //           <span>Shop</span>
// //         </NavLink>
// //       </nav>
// //       <div className="mt-6">
// //         <button
// //           onClick={handleLogout}
// //           className=" w-full bg-[#00FF00] hover:bg-red-600 font-bold text-black  duration-200
// //         py-2 px-4 rounded flex items-center justify-center space-x-2 transition-colors"
// //         >
// //           <FaSignOutAlt />
// //           <span>Logout</span>
// //         </button>
// //       </div>
// //     </div>
// //   );
// // };

// // export default AdminSidbar;

// import React from "react";
// import {
//   FaBoxOpen,
//   FaClipboardList,
//   FaSignOutAlt,
//   FaStore,
//   FaUser,
// } from "react-icons/fa";
// import { useDispatch } from "react-redux";
// import { Link, NavLink, useNavigate } from "react-router-dom";
// import { logout } from "../../redux/slices/authSlice";
// import { clearCart } from "../../redux/slices/cartSlice";

// const AdminSidebar = () => {
//   const navigate = useNavigate();
//   const dispatch = useDispatch();

//   const handleLogout = () => {
//     dispatch(logout());
//     dispatch(clearCart());
//     navigate("/");
//   };

//   return (
//     <div className="p-6 bg-white shadow-md h-full border-r border-gray-200">
//       {/* Logo */}
//       <div className="mb-8">
//         <Link
//           to="/admin"
//           className="text-2xl font-bold text-blue-600 hover:text-blue-700"
//         >
//           AoToArT
//         </Link>
//       </div>

//       {/* Navigation */}
//       <nav className="flex flex-col space-y-2">
//         <NavLink
//           to="/admin/users"
//           className={({ isActive }) =>
//             isActive
//               ? "bg-blue-100 text-blue-700 font-medium py-3 px-4 rounded flex items-center space-x-2"
//               : "text-gray-700 hover:bg-blue-50 hover:text-blue-600 py-3 px-4 rounded flex items-center space-x-2"
//           }
//         >
//           <FaUser />
//           <span>Users</span>
//         </NavLink>

//         <NavLink
//           to="/admin/products"
//           className={({ isActive }) =>
//             isActive
//               ? "bg-blue-100 text-blue-700 font-medium py-3 px-4 rounded flex items-center space-x-2"
//               : "text-gray-700 hover:bg-blue-50 hover:text-blue-600 py-3 px-4 rounded flex items-center space-x-2"
//           }
//         >
//           <FaBoxOpen />
//           <span>Products</span>
//         </NavLink>

//         <NavLink
//           to="/admin/orders"
//           className={({ isActive }) =>
//             isActive
//               ? "bg-blue-100 text-blue-700 font-medium py-3 px-4 rounded flex items-center space-x-2"
//               : "text-gray-700 hover:bg-blue-50 hover:text-blue-600 py-3 px-4 rounded flex items-center space-x-2"
//           }
//         >
//           <FaClipboardList />
//           <span>Orders</span>
//         </NavLink>

//         <NavLink
//           to="/"
//           className={({ isActive }) =>
//             isActive
//               ? "bg-blue-100 text-blue-700 font-medium py-3 px-4 rounded flex items-center space-x-2"
//               : "text-gray-700 hover:bg-blue-50 hover:text-blue-600 py-3 px-4 rounded flex items-center space-x-2"
//           }
//         >
//           <FaStore />
//           <span>Shop</span>
//         </NavLink>
//       </nav>

//       {/* Logout */}
//       <div className="mt-8">
//         <button
//           onClick={handleLogout}
//           className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded flex items-center justify-center space-x-2 transition-colors"
//         >
//           <FaSignOutAlt />
//           <span>Logout</span>
//         </button>
//       </div>
//     </div>
//   );
// };

// export default AdminSidebar;
import React from "react";
import {
  Users,
  Package,
  ClipboardList,
  ShoppingBag,
  LogOut,
} from "lucide-react";
import { useDispatch } from "react-redux";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { logout } from "../../redux/slices/authSlice";
import { clearCart } from "../../redux/slices/cartSlice";
import { motion } from "framer-motion";

const AdminSidebar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearCart());
    navigate("/");
  };

  return (
    <div className="p-6 bg-white shadow-lg h-full border-r border-gray-200 font-sans flex flex-col justify-between">
      {/* Logo */}
      <div>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Link
            to="/admin"
            className="text-3xl font-extrabold text-emerald-600 hover:text-emerald-700 transition-colors"
          >
            AoToArT
          </Link>
        </motion.div>

        {/* Navigation */}
        <nav className="flex flex-col space-y-2 mt-10">
          {[
            { to: "/admin/users", icon: <Users size={20} />, label: "Users" },
            {
              to: "/admin/products",
              icon: <Package size={20} />,
              label: "Products",
            },
            {
              to: "/admin/orders",
              icon: <ClipboardList size={20} />,
              label: "Orders",
            },
            { to: "/", icon: <ShoppingBag size={20} />, label: "Shop" },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.03, x: 5 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center space-x-3 py-3 px-4 rounded-lg transition-colors ${
                    isActive
                      ? "bg-emerald-100 text-emerald-700 font-semibold"
                      : "text-gray-700 hover:bg-emerald-50 hover:text-emerald-600"
                  }`
                }
              >
                {item.icon}
                <span>{item.label}</span>
              </NavLink>
            </motion.div>
          ))}
        </nav>
      </div>

      {/* Logout */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="mt-8"
      >
        <button
          onClick={handleLogout}
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 px-4 rounded-lg flex items-center justify-center space-x-2 transition-colors"
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </motion.div>
    </div>
  );
};

export default AdminSidebar;
