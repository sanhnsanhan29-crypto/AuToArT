// // import React, { useEffect, useState } from "react";
// // import { useDispatch, useSelector } from "react-redux";
// // import { useNavigate } from "react-router-dom";
// // import { addUser, deleteUser, fetchUsers, updateUser } from "../../redux/slices/adminSlice";

// // const UserManagement = () => {
// //   const dispatch = useDispatch();
// //   const navigate = useNavigate();

// //   const { user } = useSelector((state) => state.auth);
// //   const { users, loading, error } = useSelector((state) => state.admin);

// //   useEffect(() => {
// //     if (user && user.role !== "admin") {
// //       navigate("/");
// //     }
// //   }, [user, navigate]);

// //   useEffect(() => {
// //     if (user && user.role === "admin") {
// //       dispatch(fetchUsers());
// //     }
// //   }, [dispatch, user]);

// //   const [formData, setFormData] = useState({
// //     name: "",
// //     email: "",
// //     password: "",
// //     role: "customer", //defualt role
// //   });

// //   const handleChange = (e) => {
// //     setFormData({
// //       ...formData,
// //       [e.target.name]: e.target.value,
// //     });
// //   };

// //   const handleSubmit = (e) => {
// //     e.preventDefault();
// //     dispatch(addUser(formData));

// //     //reset the form after the submision

// //     setFormData({
// //       name: "",
// //       email: "",
// //       password: "",
// //       role: "customer",
// //     });
// //   };

// //   const handleRoleChange = (userId, newRole) => {
// //     dispatch(updateUser({ id: userId, role: newRole }));
// //   };

// //   const handleDeleteUser = (userId) => {
// //     if (window.confirm("Are you sure you want to delete this user!"))
// //       dispatch(deleteUser(userId));
// //   };

// //   return (
// //     <div className=" max-w-7xl mx-auto p-6">
// //       <h2 className=" text-2xl font-bold mb-6 text-white">User Management</h2>
// //       {loading && <p>Loading...</p>}
// //       {error && <p>Error:{error}...</p>}

// //       {/* add new user */}
// //       <div className="p-6 rounded-lg mb-6">
// //         <h3 className="text-lg  font-bold mb-6 text-[#16F467]">
// //           {" "}
// //           Add new user
// //         </h3>
// //         <form onSubmit={handleSubmit} className="">
// //           <div className="mb-4 ">
// //             <label className=" block text-gray-500">Name</label>
// //             <input
// //               type="text"
// //               name="name"
// //               value={formData.name}
// //               onChange={handleChange}
// //               className=" w-full text-gray-200  p-2 border rounded"
// //               required
// //             />
// //           </div>
// //           <div className="mb-4 ">
// //             <label className=" block text-gray-500">Email</label>
// //             <input
// //               type="email"
// //               name="email"
// //               value={formData.email}
// //               onChange={handleChange}
// //               className=" w-full text-gray-200  p-2 border rounded"
// //               required
// //             />
// //           </div>
// //           <div className="mb-4 ">
// //             <label className=" block text-gray-500">Password</label>
// //             <input
// //               type="password"
// //               name="password"
// //               value={formData.password}
// //               onChange={handleChange}
// //               className=" w-full text-gray-200  p-2 border rounded"
// //               required
// //             />
// //           </div>
// //           <div className="mb-4 ">
// //             <label className=" block text-gray-500">Role</label>
// //             <select
// //               name="role"
// //               value={formData.role}
// //               onChange={handleChange}
// //               className=" w-full text-gray-200  p-3 border rounded"
// //             >
// //               <option value="customer"> Customer</option>
// //               <option value="admin"> Admin</option>
// //             </select>
// //           </div>
// //           <button
// //             type="submit"
// //             className=" bg-[#16F467 bg-[#00FF00] text-black  font-semibold py-2 px-4 rounded hover:bg-lime-600"
// //           >
// //             Add User
// //           </button>
// //         </form>
// //       </div>

// //       {/* user list managemaent */}
// //       <div className=" overflow-x-auto shadow-md ">
// //         <table className=" min-w-full text-left text-gray-500 ">
// //           <thead className=" bg-gray-100 text-xs uppercase text-gray-700">
// //             <tr>
// //               <th className=" py-3 px-4 ">Name</th>
// //               <th className=" py-3 px-4 ">Email</th>
// //               <th className=" py-3 px-4 ">Role</th>
// //               <th className=" py-3 px-4 ">Actions</th>
// //             </tr>
// //           </thead>
// //           <tbody>
// //             {users.map((user) => (
// //               <tr key={user._id} className=" border-b hover:bg-gray-800">
// //                 <td className=" p-4 font-medium text-gray-400 whitespace-nowrap">
// //                   {user.name}
// //                 </td>
// //                 <td className="p-4">{user.email}</td>
// //                 <td className="p-4">
// //                   <select
// //                     value={user.role}
// //                     onChange={(e) => handleRoleChange(user._id, e.target.value)}
// //                     className=" p-2 border rounded"
// //                   >
// //                     <option value="customer">Customer</option>
// //                     <option value="admin">Admin</option>
// //                   </select>
// //                 </td>
// //                 <td className="p-4">
// //                   <button
// //                     onClick={() => handleDeleteUser(user._id)}
// //                     className=" bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
// //                   >
// //                     Delete
// //                   </button>
// //                 </td>
// //               </tr>
// //             ))}
// //           </tbody>
// //         </table>
// //       </div>
// //     </div>
// //   );
// // };

// // export default UserManagement;


// import React, { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import {
//   addUser,
//   deleteUser,
//   fetchUsers,
//   updateUser,
// } from "../../redux/slices/adminSlice";

// const UserManagement = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const { user } = useSelector((state) => state.auth);
//   const { users, loading, error } = useSelector((state) => state.admin);

//   useEffect(() => {
//     if (user && user.role !== "admin") {
//       navigate("/");
//     }
//   }, [user, navigate]);

//   useEffect(() => {
//     if (user && user.role === "admin") {
//       dispatch(fetchUsers());
//     }
//   }, [dispatch, user]);

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     role: "customer",
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     dispatch(addUser(formData));
//     setFormData({
//       name: "",
//       email: "",
//       password: "",
//       role: "customer",
//     });
//   };

//   const handleRoleChange = (userId, newRole) => {
//     dispatch(updateUser({ id: userId, role: newRole }));
//   };

//   const handleDeleteUser = (userId) => {
//     if (window.confirm("Are you sure you want to delete this user!"))
//       dispatch(deleteUser(userId));
//   };

//   return (
//     <div className="max-w-7xl mx-auto p-6 bg-gradient-to-br from-white to-blue-50 rounded-xl shadow-lg transition-all duration-500">
//       <h2 className="text-3xl font-bold mb-6 text-blue-700 animate-fadeIn">
//         User Management
//       </h2>
//       {loading && <p className="text-blue-500">Loading...</p>}
//       {error && <p className="text-red-500">Error: {error}...</p>}

//       {/* add new user */}
//       <div className="p-6 bg-white rounded-lg mb-6 shadow-md transition-transform transform hover:scale-[1.01] duration-300">
//         <h3 className="text-xl font-bold mb-6 text-blue-600">
//           Add New User
//         </h3>
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div>
//             <label className="block text-gray-600">Name</label>
//             <input
//               type="text"
//               name="name"
//               value={formData.name}
//               onChange={handleChange}
//               className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
//               required
//             />
//           </div>
//           <div>
//             <label className="block text-gray-600">Email</label>
//             <input
//               type="email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
//               required
//             />
//           </div>
//           <div>
//             <label className="block text-gray-600">Password</label>
//             <input
//               type="password"
//               name="password"
//               value={formData.password}
//               onChange={handleChange}
//               className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
//               required
//             />
//           </div>
//           <div>
//             <label className="block text-gray-600">Role</label>
//             <select
//               name="role"
//               value={formData.role}
//               onChange={handleChange}
//               className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
//             >
//               <option value="customer">Customer</option>
//               <option value="admin">Admin</option>
//             </select>
//           </div>
//           <button
//             type="submit"
//             className="bg-blue-500 text-white font-semibold py-2 px-4 rounded hover:bg-blue-600 active:scale-95 transition"
//           >
//             Add User
//           </button>
//         </form>
//       </div>

//       {/* user list management */}
//       <div className="overflow-x-auto shadow-md rounded-lg bg-white">
//         <table className="min-w-full text-left text-gray-700">
//           <thead className="bg-blue-100 text-xs uppercase text-blue-700">
//             <tr>
//               <th className="py-3 px-4">Name</th>
//               <th className="py-3 px-4">Email</th>
//               <th className="py-3 px-4">Role</th>
//               <th className="py-3 px-4">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {users.map((u) => (
//               <tr
//                 key={u._id}
//                 className="border-b hover:bg-blue-50 transition-colors"
//               >
//                 <td className="p-4 font-medium text-gray-900 whitespace-nowrap">
//                   {u.name}
//                 </td>
//                 <td className="p-4">{u.email}</td>
//                 <td className="p-4">
//                   <select
//                     value={u.role}
//                     onChange={(e) => handleRoleChange(u._id, e.target.value)}
//                     className="p-2 border rounded focus:ring-2 focus:ring-blue-400 transition"
//                   >
//                     <option value="customer">Customer</option>
//                     <option value="admin">Admin</option>
//                   </select>
//                 </td>
//                 <td className="p-4">
//                   <button
//                     onClick={() => handleDeleteUser(u._id)}
//                     className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 active:scale-95 transition"
//                   >
//                     Delete
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default UserManagement;

import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  addUser,
  deleteUser,
  fetchUsers,
  updateUser,
} from "../../redux/slices/adminSlice";

const UserManagement = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user } = useSelector((state) => state.auth);
  const { users, loading, error } = useSelector((state) => state.admin);

  useEffect(() => {
    if (user && user.role !== "admin") {
      navigate("/");
    }
  }, [user, navigate]);

  useEffect(() => {
    if (user && user.role === "admin") {
      dispatch(fetchUsers());
    }
  }, [dispatch, user]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "customer",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addUser(formData));
    setFormData({
      name: "",
      email: "",
      password: "",
      role: "customer",
    });
  };

  const handleRoleChange = (userId, newRole) => {
    dispatch(updateUser({ id: userId, role: newRole }));
  };

  const handleDeleteUser = (userId) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      dispatch(deleteUser(userId));
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6 bg-white rounded-xl shadow-sm font-sans">
      {/* Title */}
      <h2 className="text-3xl font-bold mb-6 text-gray-800">
        User Management
      </h2>

      {loading && <p className="text-blue-500">Loading...</p>}
      {error && <p className="text-red-500">Error: {error}</p>}

      {/* Add New User */}
      <div className="p-6 bg-gray-50 rounded-lg mb-6 border border-gray-200">
        <h3 className="text-xl font-semibold mb-4 text-gray-700">
          Add New User
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-600 mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-400 focus:outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-gray-600 mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-400 focus:outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-gray-600 mb-1">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-400 focus:outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-gray-600 mb-1">Role</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-400 bg-white"
            >
              <option value="customer">Customer</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <button
            type="submit"
            className="bg-blue-600 text-white font-semibold py-2 px-4 rounded hover:bg-blue-700"
          >
            Add User
          </button>
        </form>
      </div>

      {/* User List */}
      <div className="overflow-x-auto border border-gray-200 rounded-lg">
        <table className="min-w-full text-left text-sm text-gray-700">
          <thead className="bg-gray-100 text-gray-700 uppercase text-xs">
            <tr>
              <th className="py-3 px-4">Name</th>
              <th className="py-3 px-4">Email</th>
              <th className="py-3 px-4">Role</th>
              <th className="py-3 px-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr
                key={u._id}
                className="border-b hover:bg-gray-50"
              >
                <td className="p-4 font-medium text-gray-900 whitespace-nowrap">
                  {u.name}
                </td>
                <td className="p-4">{u.email}</td>
                <td className="p-4">
                  <select
                    value={u.role}
                    onChange={(e) => handleRoleChange(u._id, e.target.value)}
                    className="p-2 border rounded bg-white focus:ring-2 focus:ring-blue-400"
                  >
                    <option value="customer">Customer</option>
                    <option value="admin">Admin</option>
                  </select>
                </td>
                <td className="p-4">
                  <button
                    onClick={() => handleDeleteUser(u._id)}
                    className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr>
                <td colSpan={4} className="p-4 text-center text-gray-500">
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserManagement;
