// // // // import React from "react";
// // // // import { useEffect } from "react";
// // // // import { useDispatch, useSelector } from "react-redux";
// // // // import { Link } from "react-router-dom";
// // // // import { fetchAdminProducts } from "../../redux/slices/adminProductSlice";
// // // // import { fetchAllOrders } from "../../redux/slices/adminOrderSlice";

// // // // const AdminHomePage = () => {
// // // //   const dispatch = useDispatch();
// // // //   const {
// // // //     products,
// // // //     loading: productsLoading,
// // // //     error: productsError,
// // // //   } = useSelector((state) => state.adminProducts);

// // // //   const {
// // // //     orders,totalOrders,
// // // //     totalSales,
// // // //     loading:ordersLoading,
// // // //     error:ordersError,
// // // //   }= useSelector((state)=> state.adminOrders)


// // // //   useEffect(()=>{
// // // //     dispatch(fetchAdminProducts())
// // // //     dispatch(fetchAllOrders())
// // // //   }, [ dispatch])

// // // //   return (
// // // //     <div className=" max-w-7xl mx-auto p-6 text-white">
// // // //       <h1 className=" text-3xl font-bold mb-6">Admin Dashboard</h1>
// // // //       {productsLoading || ordersLoading ? (
// // // //         <p>Loading...</p>
// // // //       ): productsError ? (
// // // //         <p className="text-red-500 "> Error fetching Products:{productsError}</p>
// // // //       ): ordersError ? (
// // // //       <p className="text-red-500 "> Error fetching orders:{ordersError}</p>

// // // //       ): (
// // // //       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
// // // //         <div
// // // //           className="p-4 shadow-lg border-[#16F467] border rounded-lg hover:-translate-y-1 hover:shadow-[0_5px_10px_black]
// // // //          hover:border-black transition duration-300"
// // // //         >
// // // //           <h2 className=" text-xl font-semibold ">Revenue</h2>
// // // //           <p className=" text-2xl text-lime-500">${totalSales.toFixed(2)}</p>
// // // //         </div>
// // // //         <div className="p-4 shadow-md border-[#16F467] border rounded-lg hover:-translate-y-1 hover:shadow-[0_5px_10px_black] hover:border-black transition duration-300">
// // // //           <h2 className=" text-xl font-semibold ">Total Orders</h2>
// // // //           <p className=" text-2xl text-lime-500">{totalOrders}</p>
// // // //           <Link to="/admin/orders" className=" text-blue-500 hover:underline">
// // // //             Manage Orders
// // // //           </Link>
// // // //         </div>
// // // //         <div className="p-4 shadow-md border-[#16F467] border rounded-lg hover:-translate-y-1 hover:shadow-[0_5px_10px_black] hover:border-black transition duration-300">
// // // //           <h2 className=" text-xl font-semibold ">Total Products</h2>
// // // //           <p className=" text-2xl text-lime-500">{products.length}</p>
// // // //           <Link to="/admin/products" className=" text-blue-500 hover:underline">
// // // //             Manage Products
// // // //           </Link>
// // // //         </div>
// // // //       </div>
// // // //       )}
// // // //       <div className="mt-6">
// // // //         <h2 className=" text-2xl font-bold mb-4 ">Recent Orders</h2>
// // // //         <div className=" overflow-x-auto">
// // // //           <table className=" min-w-full text-left text-gray-500">
// // // //             <thead className=" bg-gray-300 text-xs uppercase text-gray-700">
// // // //               <tr>
// // // //                 <th className=" py-3 px-4"> OrderID</th>
// // // //                 <th className=" py-3 px-4"> User</th>
// // // //                 <th className=" py-3 px-4"> Total Price</th>
// // // //                 <th className=" py-3 px-4"> Status</th>
// // // //               </tr>
// // // //             </thead>
// // // //             <tbody>
// // // //               {orders.length > 0 ? (
// // // //                 orders.map((order) => (
// // // //                   <tr
// // // //                     key={order._id}
// // // //                     className=" border-b border-gray-300 hover:bg-gray-800 cursor-pointer"
// // // //                   >
// // // //                     <td className=" p-4">{order._id}</td>
// // // //                     <td className=" p-4">{order.user.name}</td>
// // // //                     <td className=" p-4">{order.totalPrice.toFixed(2)}</td>
// // // //                     <td className=" p-4">{order.status}</td>
// // // //                   </tr>
// // // //                 ))
// // // //               ) : (
// // // //                 <tr>
// // // //                   <td colSpan={4} className=" p-4 text-center text-gray-500">
// // // //                     No recent orders found.
// // // //                   </td>
// // // //                 </tr>
// // // //               )}
// // // //             </tbody>
// // // //           </table>
// // // //         </div>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default AdminHomePage;
// // // import React, { useEffect } from "react";
// // // import { useDispatch, useSelector } from "react-redux";
// // // import { Link } from "react-router-dom";
// // // import { fetchAdminProducts } from "../../redux/slices/adminProductSlice";
// // // import { fetchAllOrders } from "../../redux/slices/adminOrderSlice";
// // // import { motion } from "framer-motion";

// // // const AdminHomePage = () => {
// // //   const dispatch = useDispatch();
// // //   const {
// // //     products,
// // //     loading: productsLoading,
// // //     error: productsError,
// // //   } = useSelector((state) => state.adminProducts);

// // //   const {
// // //     orders,
// // //     totalOrders,
// // //     totalSales,
// // //     loading: ordersLoading,
// // //     error: ordersError,
// // //   } = useSelector((state) => state.adminOrders);

// // //   useEffect(() => {
// // //     dispatch(fetchAdminProducts());
// // //     dispatch(fetchAllOrders());
// // //   }, [dispatch]);

// // //   return (
// // //     <div className="max-w-7xl mx-auto p-6 text-white">
// // //       <motion.h1
// // //         className="text-3xl font-bold mb-6 text-[#16F467]"
// // //         initial={{ opacity: 0, y: -20 }}
// // //         animate={{ opacity: 1, y: 0 }}
// // //         transition={{ duration: 0.6 }}
// // //       >
// // //         Admin Dashboard
// // //       </motion.h1>

// // //       {productsLoading || ordersLoading ? (
// // //         <p>Loading...</p>
// // //       ) : productsError ? (
// // //         <p className="text-red-500">
// // //           Error fetching Products: {productsError}
// // //         </p>
// // //       ) : ordersError ? (
// // //         <p className="text-red-500">Error fetching orders: {ordersError}</p>
// // //       ) : (
// // //         <motion.div
// // //           className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
// // //           initial="hidden"
// // //           animate="visible"
// // //           variants={{
// // //             hidden: { opacity: 0, y: 30 },
// // //             visible: {
// // //               opacity: 1,
// // //               y: 0,
// // //               transition: { staggerChildren: 0.2 },
// // //             },
// // //           }}
// // //         >
// // //           {/* Revenue Card */}
// // //           <motion.div
// // //             className="p-6 shadow-lg border border-[#16F467] rounded-xl bg-gray-900 hover:shadow-[0_0_20px_#16F467] transition-all duration-300"
// // //             whileHover={{ scale: 1.05 }}
// // //           >
// // //             <h2 className="text-xl font-semibold">Revenue</h2>
// // //             <p className="text-3xl text-[#16F467] mt-2">
// // //               ${totalSales.toFixed(2)}
// // //             </p>
// // //           </motion.div>

// // //           {/* Orders Card */}
// // //           <motion.div
// // //             className="p-6 shadow-lg border border-[#16F467] rounded-xl bg-gray-900 hover:shadow-[0_0_20px_#16F467] transition-all duration-300"
// // //             whileHover={{ scale: 1.05 }}
// // //           >
// // //             <h2 className="text-xl font-semibold">Total Orders</h2>
// // //             <p className="text-3xl text-[#16F467] mt-2">{totalOrders}</p>
// // //             <Link
// // //               to="/admin/orders"
// // //               className="text-blue-400 hover:underline mt-2 inline-block"
// // //             >
// // //               Manage Orders →
// // //             </Link>
// // //           </motion.div>

// // //           {/* Products Card */}
// // //           <motion.div
// // //             className="p-6 shadow-lg border border-[#16F467] rounded-xl bg-gray-900 hover:shadow-[0_0_20px_#16F467] transition-all duration-300"
// // //             whileHover={{ scale: 1.05 }}
// // //           >
// // //             <h2 className="text-xl font-semibold">Total Products</h2>
// // //             <p className="text-3xl text-[#16F467] mt-2">{products.length}</p>
// // //             <Link
// // //               to="/admin/products"
// // //               className="text-blue-400 hover:underline mt-2 inline-block"
// // //             >
// // //               Manage Products →
// // //             </Link>
// // //           </motion.div>
// // //         </motion.div>
// // //       )}

// // //       {/* Recent Orders Table */}
// // //       <div className="mt-10">
// // //         <motion.h2
// // //           className="text-2xl font-bold mb-4 text-[#16F467]"
// // //           initial={{ opacity: 0, x: -20 }}
// // //           animate={{ opacity: 1, x: 0 }}
// // //           transition={{ duration: 0.6 }}
// // //         >
// // //           Recent Orders
// // //         </motion.h2>

// // //         <div className="overflow-x-auto rounded-xl shadow-md">
// // //           <table className="min-w-full text-left text-gray-300 bg-gray-900 border border-[#16F467]">
// // //             <thead className="bg-gray-800 text-xs uppercase text-[#16F467]">
// // //               <tr>
// // //                 <th className="py-3 px-4">Order ID</th>
// // //                 <th className="py-3 px-4">User</th>
// // //                 <th className="py-3 px-4">Total Price</th>
// // //                 <th className="py-3 px-4">Status</th>
// // //               </tr>
// // //             </thead>
// // //             <tbody>
// // //               {orders.length > 0 ? (
// // //                 orders.slice(0, 5).map((order) => (
// // //                   <motion.tr
// // //                     key={order._id}
// // //                     className="border-b border-gray-700 hover:bg-gray-800 transition"
// // //                     whileHover={{ scale: 1.01 }}
// // //                   >
// // //                     <td className="p-4 text-sm">#{order._id}</td>
// // //                     <td className="p-4">{order.user.name}</td>
// // //                     <td className="p-4">${order.totalPrice.toFixed(2)}</td>
// // //                     <td className="p-4">{order.status}</td>
// // //                   </motion.tr>
// // //                 ))
// // //               ) : (
// // //                 <tr>
// // //                   <td
// // //                     colSpan={4}
// // //                     className="p-4 text-center text-gray-500 italic"
// // //                   >
// // //                     No recent orders found.
// // //                   </td>
// // //                 </tr>
// // //               )}
// // //             </tbody>
// // //           </table>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default AdminHomePage;

// // import React, { useEffect } from "react";
// // import { useDispatch, useSelector } from "react-redux";
// // import { Link } from "react-router-dom";
// // import { fetchAdminProducts } from "../../redux/slices/adminProductSlice";
// // import { fetchAllOrders } from "../../redux/slices/adminOrderSlice";
// // import { motion } from "framer-motion";

// // const AdminHomePage = () => {
// //   const dispatch = useDispatch();
// //   const {
// //     products,
// //     loading: productsLoading,
// //     error: productsError,
// //   } = useSelector((state) => state.adminProducts);

// //   const {
// //     orders,
// //     totalOrders,
// //     totalSales,
// //     loading: ordersLoading,
// //     error: ordersError,
// //   } = useSelector((state) => state.adminOrders);

// //   useEffect(() => {
// //     dispatch(fetchAdminProducts());
// //     dispatch(fetchAllOrders());
// //   }, [dispatch]);

// //   return (
// //     <div className="max-w-7xl mx-auto p-6 text-gray-800">
// //       {/* Dashboard Title */}
// //       <motion.h1
// //         className="text-3xl font-bold mb-6 text-indigo-600"
// //         initial={{ opacity: 0, y: -20 }}
// //         animate={{ opacity: 1, y: 0 }}
// //         transition={{ duration: 0.6 }}
// //       >
// //         Admin Dashboard
// //       </motion.h1>

// //       {productsLoading || ordersLoading ? (
// //         <p>Loading...</p>
// //       ) : productsError ? (
// //         <p className="text-red-500">
// //           Error fetching Products: {productsError}
// //         </p>
// //       ) : ordersError ? (
// //         <p className="text-red-500">Error fetching orders: {ordersError}</p>
// //       ) : (
// //         <motion.div
// //           className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
// //           initial="hidden"
// //           animate="visible"
// //           variants={{
// //             hidden: { opacity: 0, y: 30 },
// //             visible: {
// //               opacity: 1,
// //               y: 0,
// //               transition: { staggerChildren: 0.2 },
// //             },
// //           }}
// //         >
// //           {/* Revenue Card */}
// //           <motion.div
// //             className="p-6 shadow-lg border border-indigo-200 rounded-xl bg-white hover:shadow-indigo-300 transition-all duration-300"
// //             whileHover={{ scale: 1.05 }}
// //           >
// //             <h2 className="text-xl font-semibold">Revenue</h2>
// //             <p className="text-3xl text-indigo-600 mt-2">
// //               ${totalSales.toFixed(2)}
// //             </p>
// //           </motion.div>

// //           {/* Orders Card */}
// //           <motion.div
// //             className="p-6 shadow-lg border border-indigo-200 rounded-xl bg-white hover:shadow-indigo-300 transition-all duration-300"
// //             whileHover={{ scale: 1.05 }}
// //           >
// //             <h2 className="text-xl font-semibold">Total Orders</h2>
// //             <p className="text-3xl text-indigo-600 mt-2">{totalOrders}</p>
// //             <Link
// //               to="/admin/orders"
// //               className="text-blue-500 hover:underline mt-2 inline-block"
// //             >
// //               Manage Orders →
// //             </Link>
// //           </motion.div>

// //           {/* Products Card */}
// //           <motion.div
// //             className="p-6 shadow-lg border border-indigo-200 rounded-xl bg-white hover:shadow-indigo-300 transition-all duration-300"
// //             whileHover={{ scale: 1.05 }}
// //           >
// //             <h2 className="text-xl font-semibold">Total Products</h2>
// //             <p className="text-3xl text-indigo-600 mt-2">{products.length}</p>
// //             <Link
// //               to="/admin/products"
// //               className="text-blue-500 hover:underline mt-2 inline-block"
// //             >
// //               Manage Products →
// //             </Link>
// //           </motion.div>
// //         </motion.div>
// //       )}

// //       {/* Recent Orders Table */}
// //       <div className="mt-10">
// //         <motion.h2
// //           className="text-2xl font-bold mb-4 text-indigo-600"
// //           initial={{ opacity: 0, x: -20 }}
// //           animate={{ opacity: 1, x: 0 }}
// //           transition={{ duration: 0.6 }}
// //         >
// //           Recent Orders
// //         </motion.h2>

// //         <div className="overflow-x-auto rounded-xl shadow-md bg-white">
// //           <table className="min-w-full text-left text-gray-700 border border-gray-200">
// //             <thead className="bg-indigo-100 text-xs uppercase text-indigo-700">
// //               <tr>
// //                 <th className="py-3 px-4">Order ID</th>
// //                 <th className="py-3 px-4">User</th>
// //                 <th className="py-3 px-4">Total Price</th>
// //                 <th className="py-3 px-4">Status</th>
// //               </tr>
// //             </thead>
// //             <tbody>
// //               {orders.length > 0 ? (
// //                 orders.slice(0, 5).map((order) => (
// //                   <motion.tr
// //                     key={order._id}
// //                     className="border-b border-gray-200 hover:bg-indigo-50 transition"
// //                     whileHover={{ scale: 1.01 }}
// //                   >
// //                     <td className="p-4 text-sm">#{order._id}</td>
// //                     <td className="p-4">{order.user.name}</td>
// //                     <td className="p-4">${order.totalPrice.toFixed(2)}</td>
// //                     <td className="p-4">{order.status}</td>
// //                   </motion.tr>
// //                 ))
// //               ) : (
// //                 <tr>
// //                   <td
// //                     colSpan={4}
// //                     className="p-4 text-center text-gray-500 italic"
// //                   >
// //                     No recent orders found.
// //                   </td>
// //                 </tr>
// //               )}
// //             </tbody>
// //           </table>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default AdminHomePage;

// import React, { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { Link } from "react-router-dom";
// import { fetchAdminProducts } from "../../redux/slices/adminProductSlice";
// import { fetchAllOrders } from "../../redux/slices/adminOrderSlice";

// const AdminHomePage = () => {
//   const dispatch = useDispatch();
//   const {
//     products,
//     loading: productsLoading,
//     error: productsError,
//   } = useSelector((state) => state.adminProducts);

//   const {
//     orders,
//     totalOrders,
//     totalSales,
//     loading: ordersLoading,
//     error: ordersError,
//   } = useSelector((state) => state.adminOrders);

//   useEffect(() => {
//     dispatch(fetchAdminProducts());
//     dispatch(fetchAllOrders());
//   }, [dispatch]);

//   return (
//     <div className="max-w-7xl mx-auto p-6 text-gray-800 bg-white min-h-screen">
//       {/* Dashboard Title */}
//       <h1 className="text-3xl font-bold mb-6 text-gray-900">Admin Dashboard</h1>

//       {productsLoading || ordersLoading ? (
//         <p>Loading...</p>
//       ) : productsError ? (
//         <p className="text-red-500">Error fetching Products: {productsError}</p>
//       ) : ordersError ? (
//         <p className="text-red-500">Error fetching orders: {ordersError}</p>
//       ) : (
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//           {/* Revenue Card */}
//           <div className="p-6 rounded-xl bg-white border border-gray-200 shadow hover:shadow-md hover:scale-[1.02] transition">
//             <h2 className="text-xl font-semibold text-gray-700">Revenue</h2>
//             <p className="text-4xl font-bold text-green-600 mt-3">
//               ${totalSales.toFixed(2)}
//             </p>
//           </div>

//           {/* Orders Card */}
//           <div className="p-6 rounded-xl bg-white border border-gray-200 shadow hover:shadow-md hover:scale-[1.02] transition">
//             <h2 className="text-xl font-semibold text-gray-700">Total Orders</h2>
//             <p className="text-4xl font-bold text-blue-600 mt-3">
//               {totalOrders}
//             </p>
//             <Link
//               to="/admin/orders"
//               className="text-blue-500 hover:underline mt-3 inline-block"
//             >
//               Manage Orders →
//             </Link>
//           </div>

//           {/* Products Card */}
//           <div className="p-6 rounded-xl bg-white border border-gray-200 shadow hover:shadow-md hover:scale-[1.02] transition">
//             <h2 className="text-xl font-semibold text-gray-700">
//               Total Products
//             </h2>
//             <p className="text-4xl font-bold text-purple-600 mt-3">
//               {products.length}
//             </p>
//             <Link
//               to="/admin/products"
//               className="text-purple-500 hover:underline mt-3 inline-block"
//             >
//               Manage Products →
//             </Link>
//           </div>
//         </div>
//       )}

//       {/* Recent Orders Table */}
//       <div className="mt-12">
//         <h2 className="text-2xl font-bold mb-4 text-gray-900">Recent Orders</h2>

//         <div className="overflow-x-auto rounded-lg border border-gray-200 shadow">
//           <table className="min-w-full text-left text-gray-700 bg-white">
//             <thead className="bg-gray-100 text-xs uppercase text-gray-600">
//               <tr>
//                 <th className="py-3 px-4">Order ID</th>
//                 <th className="py-3 px-4">User</th>
//                 <th className="py-3 px-4">Total Price</th>
//                 <th className="py-3 px-4">Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {orders.length > 0 ? (
//                 orders.slice(0, 5).map((order) => (
//                   <tr
//                     key={order._id}
//                     className="border-b border-gray-200 hover:bg-gray-50 transition"
//                   >
//                     <td className="p-4 text-sm">#{order._id}</td>
//                     <td className="p-4">{order.user.name}</td>
//                     <td className="p-4">${order.totalPrice.toFixed(2)}</td>
//                     <td className="p-4">{order.status}</td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td
//                     colSpan={4}
//                     className="p-4 text-center text-gray-500 italic"
//                   >
//                     No recent orders found.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdminHomePage;

import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { fetchAdminProducts } from "../../redux/slices/adminProductSlice";
import { fetchAllOrders } from "../../redux/slices/adminOrderSlice";

const AdminHomePage = () => {
  const dispatch = useDispatch();
  const {
    products,
    loading: productsLoading,
    error: productsError,
  } = useSelector((state) => state.adminProducts);

  const {
    orders,
    totalOrders,
    totalSales,
    loading: ordersLoading,
    error: ordersError,
  } = useSelector((state) => state.adminOrders);

  useEffect(() => {
    dispatch(fetchAdminProducts());
    dispatch(fetchAllOrders());
  }, [dispatch]);

  return (
    <div className="max-w-7xl mx-auto p-8 bg-gray-50 min-h-screen">
      {/* Dashboard Title */}
      <h1 className="text-3xl font-bold mb-8 text-gray-900">
        Admin Dashboard
      </h1>

      {productsLoading || ordersLoading ? (
        <p>Loading...</p>
      ) : productsError ? (
        <p className="text-red-500">Error fetching Products: {productsError}</p>
      ) : ordersError ? (
        <p className="text-red-500">Error fetching Orders: {ordersError}</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Revenue Card */}
          <div className="p-6 rounded-xl bg-white border border-gray-200 shadow hover:shadow-lg transition">
            <h2 className="text-lg font-semibold text-gray-700">Revenue</h2>
            <p className="text-4xl font-bold text-green-600 mt-3">
              ${totalSales.toFixed(2)}
            </p>
          </div>

          {/* Orders Card */}
          <div className="p-6 rounded-xl bg-white border border-gray-200 shadow hover:shadow-lg transition">
            <h2 className="text-lg font-semibold text-gray-700">Total Orders</h2>
            <p className="text-4xl font-bold text-blue-600 mt-3">{totalOrders}</p>
            <Link
              to="/admin/orders"
              className="text-blue-500 hover:underline mt-3 inline-block"
            >
              Manage Orders →
            </Link>
          </div>

          {/* Products Card */}
          <div className="p-6 rounded-xl bg-white border border-gray-200 shadow hover:shadow-lg transition">
            <h2 className="text-lg font-semibold text-gray-700">
              Total Products
            </h2>
            <p className="text-4xl font-bold text-purple-600 mt-3">
              {products.length}
            </p>
            <Link
              to="/admin/products"
              className="text-purple-500 hover:underline mt-3 inline-block"
            >
              Manage Products →
            </Link>
          </div>
        </div>
      )}

      {/* Recent Orders Table */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">Recent Orders</h2>

        <div className="overflow-x-auto rounded-xl border border-gray-200 shadow bg-white">
          <table className="min-w-full text-left text-gray-700">
            <thead className="bg-gray-100 text-xs uppercase text-gray-600">
              <tr>
                <th className="py-3 px-4">Order ID</th>
                <th className="py-3 px-4">User</th>
                <th className="py-3 px-4">Total Price</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.length > 0 ? (
                orders.slice(0, 5).map((order) => (
                  <tr
                    key={order._id}
                    className="border-b border-gray-200 hover:bg-gray-50 transition"
                  >
                    <td className="p-4 text-sm">#{order._id}</td>
                    <td className="p-4">{order.user.name}</td>
                    <td className="p-4">${order.totalPrice.toFixed(2)}</td>
                    <td className="p-4">{order.status}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={4}
                    className="p-4 text-center text-gray-500 italic"
                  >
                    No recent orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminHomePage;

