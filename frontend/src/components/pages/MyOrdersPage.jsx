// import React, { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import { fetchUserOrders } from "../../redux/slices/orderSlice";

// const MyOrder = () => {
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const { orders, loading, error } = useSelector((state) => state.orders);

//   useEffect(() => {
//     dispatch(fetchUserOrders());
//   }, [dispatch]);

//   const handleRowClick = (orderId) => {
//     navigate(`/order/${orderId}`);
//   };

//   if (loading) return <p>Loading...</p>;
//   if (error) return <p>Error:{error}</p>;

//   return (
//     <div className="max-w-7xl mx-auto p-4 sm:p-6">
//       <h2 className="text-xl sm:text-2xl font-bold mb-6 text-white">
//         My Orders
//       </h2>
//       <div className="relative shadow-md sm:rounded-lg overflow-hidden">
//         <table className="min-w-full text-left text-gray-500">
//           <thead className="bg-gray-200 text-xs uppercase text-gray-700">
//             <tr>
//               <th className="py-2 px-4 sm:py-3">Image</th>
//               <th className="py-2 px-4 sm:py-3">Order ID</th>
//               <th className="py-2 px-4 sm:py-3">Created</th>
//               <th className="py-2 px-4 sm:py-3">Shipping Address</th>
//               <th className="py-2 px-4 sm:py-3">Items</th>
//               <th className="py-2 px-4 sm:py-3">Price</th>
//               <th className="py-2 px-4 sm:py-3">Status</th>
//             </tr>
//           </thead>
//           <tbody>
//             {orders.length > 0 ? (
//               orders.map((order) => (
//                 <tr
//                   onClick={() => handleRowClick(order._id)}
//                   key={order._id}
//                   className="border-b text-gray-400 hover:border-gray-50 cursor-pointer"
//                 >
//                   <td className="py-2 px-2 sm:py-4 sm:px-4">
//                     <img
//                       src={
//                         order.orderItems[0].image &&
//                         order.orderItems[0].image.trim() !== ""
//                           ? order.orderItems[0].image.startsWith("http")
//                             ? order.orderItems[0].image // Cloudinary/external URL
//                             : `${import.meta.env.VITE_BACKEND_URL}${
//                                 order.orderItems[0].image
//                               }` // Local backend/public image
//                           : "/images/FutureTour.jpeg" // Fallback placeholder
//                       }
//                       alt={order.orderItems[0].name || "Product"}
//                       className="w-10 h-10 sm:w-12 sm:h-12 bg-white object-cover rounded-lg"
//                     />
//                   </td>
//                   <td className="py-2 px-2 sm:py-4 font-medium text-gray-500 whitespace-nowrap">
//                     #{order._id}
//                   </td>
//                   <td className="py-2 px-2 sm:py-4">
//                     {new Date(order.createdAt).toLocaleDateString()}{" "}
//                     {new Date(order.createdAt).toLocaleTimeString()}
//                   </td>
//                   <td className="py-2 px-2 sm:py-4">
//                     {order.shippingAddress.city},{" "}
//                     {order.shippingAddress.country}
//                   </td>
//                   <td className="py-2 px-2 sm:py-4">
//                     {order.orderItems.map((item) => item.name).join(", ")}
//                   </td>
//                   <td className="py-2 px-2 sm:py-4 font-bold text-gray-400">
//                     ${order.totalPrice}
//                   </td>
//                   <td className="py-2 px-2 sm:py-4">
//                     {order.isPaid ? (
//                       <span className="text-green-600 font-semibold">Paid</span>
//                     ) : (
//                       <span className="text-red-500 font-semibold">
//                         Pending
//                       </span>
//                     )}
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan={7} className="px-4 py-4 text-center text-gray-500">
//                   you have no orders
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default MyOrder;


import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { fetchUserOrders } from "../../redux/slices/orderSlice";

const MyOrder = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { orders, loading, error } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(fetchUserOrders());
  }, [dispatch]);

  const handleRowClick = (orderId) => {
    navigate(`/order/${orderId}`);
  };

  if (loading) return <p className="text-gray-700 text-center mt-10">Loading...</p>;
  if (error) return <p className="text-red-500 text-center mt-10">Error: {error}</p>;

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 bg-gray-50 min-h-screen">
      <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-gray-800 text-center">
        My Orders
      </h2>

      <div className="overflow-x-auto relative shadow-lg rounded-lg bg-white">
        <table className="min-w-full text-left text-gray-600">
          <thead className="bg-gray-100 text-sm uppercase text-gray-700">
            <tr>
              <th className="py-3 px-4">Image</th>
              <th className="py-3 px-4">Order ID</th>
              <th className="py-3 px-4">Created</th>
              <th className="py-3 px-4">Shipping Address</th>
              <th className="py-3 px-4">Items</th>
              <th className="py-3 px-4">Price</th>
              <th className="py-3 px-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.length > 0 ? (
              orders.map((order) => (
                <tr
                  onClick={() => handleRowClick(order._id)}
                  key={order._id}
                  className="border-b hover:bg-gray-50 cursor-pointer transition-colors duration-200"
                >
                  <td className="py-3 px-4">
                    <img
                      src={
                        order.orderItems[0].image &&
                        order.orderItems[0].image.trim() !== ""
                          ? order.orderItems[0].image.startsWith("http")
                            ? order.orderItems[0].image
                            : `${import.meta.env.VITE_BACKEND_URL}${order.orderItems[0].image}`
                          : "/images/FutureTour.jpeg"
                      }
                      alt={order.orderItems[0].name || "Product"}
                      className="w-12 h-12 object-cover rounded-lg border border-gray-200"
                    />
                  </td>
                  <td className="py-3 px-4 font-medium text-gray-700 whitespace-nowrap">
                    #{order._id.slice(0, 8)}...
                  </td>
                  <td className="py-3 px-4 text-gray-600 text-sm">
                    {new Date(order.createdAt).toLocaleDateString()}{" "}
                    {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </td>
                  <td className="py-3 px-4 text-gray-600 text-sm">
                    {order.shippingAddress.city}, {order.shippingAddress.country}
                  </td>
                  <td className="py-3 px-4 text-gray-600 text-sm">
                    {order.orderItems.map((item) => item.name).join(", ")}
                  </td>
                  <td className="py-3 px-4 font-semibold text-gray-800">
                    ${order.totalPrice.toFixed(2)}
                  </td>
                  <td className="py-3 px-4">
                    {order.isPaid ? (
                      <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-sm font-medium">
                        Paid
                      </span>
                    ) : (
                      <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-sm font-medium">
                        Pending
                      </span>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="px-4 py-6 text-center text-gray-500 text-sm">
                  You have no orders
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyOrder;
