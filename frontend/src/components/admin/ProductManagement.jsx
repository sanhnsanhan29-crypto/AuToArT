// import React from "react";
// import { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { Link } from "react-router-dom";
// import { fetchAdminProducts,deleteProduct } from "../../redux/slices/adminProductSlice"

// const ProductManagement = () => {
//   const dispatch = useDispatch();
//   const { products, loading, error } = useSelector(
//     (state) => state.adminProducts
//   );

//   useEffect(() => {
//     dispatch(fetchAdminProducts());
//   }, [dispatch]);

//   const handleDelete = (id) => {
//     if (window.confirm("Are You sure yo want to delete this product?")) {
//       dispatch(deleteProduct(id));
//     }
//   };


//   if (loading ) return <p>Loading...</p>
//  if (error) return <p>Error: {error}....</p>
//   return (
//     <div className=" max-w-7xl mx-auto p-6">
//       <h2 className=" text-2xl font-bold mb-6 text-white">
//         Product Management{" "}
//       </h2>
//       <Link to="/admin/products/add-product">
//       <button className="bg-[#00ff00] font-bold mb-5 rounded-md hover:bg-green-400 px-4 py-2 ">Add Product</button></Link>
//       <div className=" overflow-x-auto shadow-md  ">
//         <table className=" min-w-full text-left text-gray-500 ">
//           <thead className=" bg-gray-300 text-xs  uppercase text-gray-700 ">
//             <tr>
//               <th className=" py-3 px-4">Name </th>
//               <th className=" py-3 px-4">Price</th>
//               <th className=" py-3 px-4">SKU</th>
//               <th className=" py-3 px-4">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {products.length > 0 ? (
//               products.map((product) => (
//                 <tr
//                   key={product._id}
//                   className=" border-b hover:bg-gray-800 cursor-pointer"
//                 >
//                   <td className=" p-4 font-medium text-gray-500 whitespace-nowrap ">
//                     {product.name}
//                   </td>
//                   <td className=" p-4"> ${product.price}</td>
//                   <td className=" p-4"> {product.sku}</td>
//                   <td className=" p-4">
//                     <Link
//                       to={`/admin/products/${product._id}/edit`}
//                       className=" bg-yellow-500 text-white px-4 py-1.5 mr-2 rounded hover:bg-yellow-600"
//                     >
//                       Edit
//                     </Link>
//                     <button
//                       onClick={() => handleDelete(product._id)}
//                       className=" bg-red-500 text-white px-2 py-1 rounded hover:bg-red-700"
//                     >
//                       Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan={4} className=" p-4 text-center text-gray-500">
//                   No product found.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default ProductManagement;

import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  fetchAdminProducts,
  deleteProduct,
} from "../../redux/slices/adminProductSlice";

const ProductManagement = () => {
  const dispatch = useDispatch();
  const { products, loading, error } = useSelector(
    (state) => state.adminProducts
  );

  useEffect(() => {
    dispatch(fetchAdminProducts());
  }, [dispatch]);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      dispatch(deleteProduct(id));
    }
  };

  if (loading) return <p className="text-blue-500">Loading...</p>;
  if (error) return <p className="text-red-500">Error: {error}...</p>;

  return (
    <div className="max-w-7xl mx-auto p-6 bg-gradient-to-br from-white to-blue-50 rounded-xl shadow-lg transition-all duration-500">
      <h2 className="text-3xl font-bold mb-6 text-blue-700">
        Product Management
      </h2>

      <Link to="/admin/products/add-product">
        <button className="bg-blue-500 text-white font-semibold mb-5 rounded-md hover:bg-blue-600 active:scale-95 transition px-4 py-2 shadow-md">
          + Add Product
        </button>
      </Link>

      <div className="overflow-x-auto shadow-md rounded-lg bg-white">
        <table className="min-w-full text-left text-gray-700">
          <thead className="bg-blue-100 text-xs uppercase text-blue-700">
            <tr>
              <th className="py-3 px-4">Name</th>
              <th className="py-3 px-4">Price</th>
              <th className="py-3 px-4">SKU</th>
              <th className="py-3 px-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.length > 0 ? (
              products.map((product) => (
                <tr
                  key={product._id}
                  className="border-b hover:bg-blue-50 transition-colors"
                >
                  <td className="p-4 font-medium text-gray-900 whitespace-nowrap">
                    {product.name}
                  </td>
                  <td className="p-4">${product.price}</td>
                  <td className="p-4">{product.sku}</td>
                  <td className="p-4">
                    <Link
                      to={`/admin/products/${product._id}/edit`}
                      className="bg-yellow-400 text-white px-4 py-1.5 mr-2 rounded hover:bg-yellow-500 active:scale-95 transition"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(product._id)}
                      className="bg-red-500 text-white px-3 py-1.5 rounded hover:bg-red-600 active:scale-95 transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={4}
                  className="p-4 text-center text-gray-500 italic"
                >
                  No products found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductManagement;
