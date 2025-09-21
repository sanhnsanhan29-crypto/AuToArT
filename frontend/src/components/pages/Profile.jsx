// import React, { useEffect } from "react";
// import MyOrder from "./MyOrdersPage";
// import { useNavigate } from "react-router-dom";
// import { logout } from "../../redux/slices/authSlice";
// import { clearCart } from "../../redux/slices/cartSlice"
// import { useSelector, useDispatch } from "react-redux"

// const Profile = () => {
//   const { user } = useSelector((state) => state.auth);
//   const navigate = useNavigate();
//   const dispatch = useDispatch();

//   useEffect(() => {
//     if (!user) {
//       navigate("/login");
//     }
//   }, [user, navigate]);

//   const handleLogout = () => {
//     dispatch(logout());
//     dispatch(clearCart());
//     navigate("/login");
//   };

//   return (
//     <div className="min-h-screen flex flex-col">
//       <div className="flex-grow container mx-auto p-4 md:p-6">
//         <div
//           className="flex flex-col md:flex-row md:space-x-6
//             space-y-7 md:space-y-0 justify-start"
//         >
//           {/* left section */}
//           <div className="w-full bg-gray-900 md:w-1/3 lg:w-1/4 shadow-md rounded-lg p-6">
//             <h1 className="text-2xl md:text-3xl text-white  font-bold mb-4">
//               {user?.name}
//             </h1>
//             <p className="text-lg text-gray-600 mb-4">{user?.email}</p>
//             <button
//             onClick={handleLogout}
//               className="w-full bg-red-500 text-white py-2
//             px-4 rounded hover:bg-red-600"
//             >
//               Logout
//             </button>
//           </div>
//           {/* right section */}
//           <div className="w-full md:w-2/3 lg:w-3/4">
//             <MyOrder />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Profile;


import React, { useEffect } from "react";
import MyOrder from "./MyOrdersPage";
import { useNavigate } from "react-router-dom";
import { logout } from "../../redux/slices/authSlice";
import { clearCart } from "../../redux/slices/cartSlice";
import { useSelector, useDispatch } from "react-redux";

const Profile = () => {
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearCart());
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="flex-grow container mx-auto p-4 md:p-6">
        <div className="flex flex-col md:flex-row md:space-x-6 space-y-7 md:space-y-0">
          {/* Left section: User Info */}
          <div className="w-full md:w-1/3 lg:w-1/4 bg-white shadow-lg rounded-xl p-6 border border-gray-200">
            <h1 className="text-2xl md:text-3xl text-gray-900 font-bold mb-2">
              {user?.name}
            </h1>
            <p className="text-gray-600 mb-6">{user?.email}</p>
            <button
              onClick={handleLogout}
              className="w-full bg-red-500 text-white py-2 px-4 rounded-lg hover:bg-red-600 transition-colors duration-200"
            >
              Logout
            </button>
          </div>

          {/* Right section: Orders */}
          <div className="w-full md:w-2/3 lg:w-3/4 bg-white shadow-lg rounded-xl border border-gray-200 p-6">
            <MyOrder />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

