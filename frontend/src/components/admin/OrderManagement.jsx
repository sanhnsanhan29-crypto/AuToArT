// import React from "react";
// import { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import { fetchAllOrders, updateOrderStatus  } from "../../redux/slices/adminOrderSlice"

// const OrderManagement = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const { user } = useSelector((state) => state.auth)
//   const { orders, loading, error } = useSelector ((state) =>state.adminOrders) 


//  useEffect(()=>{
//   if (!user || user.role !== "admin") {
//     navigate("/")
//   } else {
//     dispatch(fetchAllOrders())
//   }
//  },[dispatch, user, navigate])

//   const handleStatusChange = (orderId, status) => {
// dispatch(updateOrderStatus({ id:orderId, status}))
//   };
  

// if (loading ) return <p>Loading...</p>
// if (error) return <p>Error: {error}...</p>

//   return (
//     <div className=" max-w-7xl mx-auto p-6">
//       <h2 className=" text-2xl font-bold mb-6 text-white">Order Management</h2>
//       <div className=" overflow-x-auto shadow-md sm:rounded-lg">
//         <table className=" min-w-full text-left text-gray-500 ">
//           <thead className=" bg-gray-300 text-xs uppercase text-gray-700">
//             <tr>
//               <th className="py-3 px-4 "> Order ID</th>
//               <th className="py-3 px-4 "> Customer</th>
//               <th className="py-3 px-4 "> Total Price</th>
//               <th className="py-3 px-4 "> Status</th>
//               <th className="py-3 px-4 "> Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {orders.length > 0 ? (
//               orders.map((order) => (
//                 <tr
//                   key={order._id}
//                   className="border-b hover:bg-gray-800 cursor-pointer"
//                 >
//                   <td className=" py-4 px-4 font-medium text-gray-600 whitespace-nowrap">
//                     #{order._id}
//                   </td>
//                   <td className="p-4 "> {order.user.name}</td>
// <td className="p-4"> {Number(order.totalPrice || 0).toFixed(2)} </td>
//                   <td className="p-4">
//                     <select
//                       value={order.status}
//                       onChange={(e) =>
//                         handleStatusChange(order._id, e.target.value)
//                       }
//                       className=" bg-gray-300 border border-gray-300 text-black text-sm rounded-lg
//                     focus:ring-blue-500 block p-2.5"
//                     >
//                       <option value="Processing">Processing</option>
//                       <option value="Shipped">Shipped</option>
//                       <option value="Delivered">Delivered</option>
//                       <option value="Cancelled">Delivered</option>
//                     </select>
//                   </td>
//                   <td className="p-4">
//                     <button
//                       onClick={() => handleStatusChange(order._id, "Delivered")}
//                       className=" bg-green-500 text-black px-4 py-2 rounded hover:bg-green-600 "
//                     >
//                       Mark as Delivered
//                     </button>
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan={5} className=" p-4 text-center text-gray-500">
//                   No Orders Found.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default OrderManagement;
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  fetchAllOrders,
  updateOrderStatus,
} from "../../redux/slices/adminOrderSlice";

const OrderManagement = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user } = useSelector((state) => state.auth);
  const { orders, loading, error } = useSelector(
    (state) => state.adminOrders
  );

  useEffect(() => {
    if (!user || user.role !== "admin") {
      navigate("/");
    } else {
      dispatch(fetchAllOrders());
    }
  }, [dispatch, user, navigate]);

  const handleStatusChange = (orderId, status) => {
    dispatch(updateOrderStatus({ id: orderId, status }));
  };

  if (loading) return <p className="text-blue-500">Loading...</p>;
  if (error) return <p className="text-red-500">Error: {error}...</p>;

  return (
    <div className="max-w-7xl mx-auto p-6 bg-gradient-to-br from-white to-blue-50 rounded-xl shadow-lg transition-all duration-500">
      <h2 className="text-3xl font-bold mb-6 text-blue-700">
        Order Management
      </h2>

      <div className="overflow-x-auto shadow-md rounded-lg bg-white">
        <table className="min-w-full text-left text-gray-700">
          <thead className="bg-blue-100 text-xs uppercase text-blue-700">
            <tr>
              <th className="py-3 px-4">Order ID</th>
              <th className="py-3 px-4">Customer</th>
              <th className="py-3 px-4">Total Price</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.length > 0 ? (
              orders.map((order) => (
                <tr
                  key={order._id}
                  className="border-b hover:bg-blue-50 transition-colors"
                >
                  <td className="py-4 px-4 font-medium text-gray-900 whitespace-nowrap">
                    #{order._id}
                  </td>
                  <td className="p-4">{order.user?.name || "Unknown"}</td>
                  <td className="p-4">
                    ${Number(order.totalPrice || 0).toFixed(2)}
                  </td>
                  <td className="p-4">
                    <select
                      value={order.status}
                      onChange={(e) =>
                        handleStatusChange(order._id, e.target.value)
                      }
                      className="p-2 border rounded focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
                    >
                      <option value="Processing">Processing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td className="p-4">
                    <button
                      onClick={() =>
                        handleStatusChange(order._id, "Delivered")
                      }
                      className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 active:scale-95 transition"
                    >
                      Mark as Delivered
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={5}
                  className="p-4 text-center text-gray-500 italic"
                >
                  No Orders Found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderManagement;

