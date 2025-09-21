// // import React, { useEffect, useState } from "react";
// // import { Link } from "react-router-dom";
// // import { MdOutlineStarRate } from "react-icons/md";
// // import axios from "axios";

// // const NewItems = () => {
// //   const [newArrivals, setNewArrivals] = useState([]);

// //   useEffect(() => {
// //     const fetchNewArrivals = async () => {
// //       try {
// //         const response = await axios.get(
// //           `${import.meta.env.VITE_BACKEND_URL}/api/products/new-arrivals`
// //         );
// //         setNewArrivals(response.data);
// //       } catch (error) {
// //         console.error(error);
// //       }
// //     };
// //     fetchNewArrivals();
// //   }, []);

// //   return (
    

// //     <section className=" sm:px-5 md:px-20 my-10 py-5 flex flex-col items-center text-white">
// //       <div className="container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 ">
// //         {newArrivals.map((product) => (
// //           <Link key={product._id} to={`/product/${product._id}`} className="block">
// //             <div
              
// //               className="bg-gradient-to-tr from-gray-[#b5b5b5] to-[#1b1b1b]  p-4 rounded-lg border sm:border-gray-900 border-transparent border-b-gray-800"
// //             >
    



// //               {/* Product Image */}
// // <div className="w-full h-56 mb-4">
// //   <img
// //     src={
// //       product?.images?.[0]?.url && product.images[0].url.trim() !== ""
// //         ? product.images[0].url.startsWith("http")
// //           ? product.images[0].url // Cloudinary (or any external URL)
// //           : `${import.meta.env.VITE_BACKEND_URL}${product.images[0].url}` // Local backend image
// //         : "/images/FutureTour.jpeg" // Fallback image
// //     }
// //     alt={product?.images?.[0]?.altText || product?.name || "Product"}
// //     className="w-full h-full object-contain rounded-lg transform transition-transform duration-300 hover:scale-110"
// //   />
// // </div>


// //               {/* Product Info */}
// //               <h3 className="text-md mb-2 text-gray-300 truncate-2-lines">
// //                 {product.name}
// //               </h3>
// //               <div className="flex gap-1 items-baseline">
// //                 <p className="text-[#16F467] flex items-center  text-lg">
// //                   {product.rating}
// //                   <MdOutlineStarRate size={16} />
// //                 </p>
// //                 <p className="flex items-center gap-1 text-xs">
// //                   ({product.numReviews})
// //                 </p>
// //               </div>

// //               <div className="flex gap-3 items-baseline justify-end">
// //                 <p className="text-gray-50 font-medium text-lg  tracking-tighter mt-1">
// //                   ₹{product.discountPrice}
// //                 </p>
// //                 <p className="text-gray-400 font-medium text-xs  tracking-tighter mt-1 line-through">
// //                   ₹{product.price}
// //                 </p>
// //               </div>
// //             </div>
// //           </Link>
// //         ))}
// //       </div>
// //     </section>
// //   );
// // };

// // export default NewItems;

// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import { MdOutlineStarRate } from "react-icons/md";
// import axios from "axios";

// const NewItems = () => {
//   const [newArrivals, setNewArrivals] = useState([]);

//   useEffect(() => {
//     const fetchNewArrivals = async () => {
//       try {
//         const response = await axios.get(
//           `${import.meta.env.VITE_BACKEND_URL}/api/products/new-arrivals`
//         );
//         setNewArrivals(response.data);
//       } catch (error) {
//         console.error(error);
//       }
//     };
//     fetchNewArrivals();
//   }, []);

//   return (
//     <section className="sm:px-5 md:px-20 my-10 py-5 flex flex-col items-center">
//       <div className="container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
//         {newArrivals.map((product) => (
//           <Link
//             key={product._id}
//             to={`/product/${product._id}`}
//             className="block"
//           >
//             <div
//               className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden group"
//             >
//               {/* Product Image */}
//               <div className="w-full h-56 bg-gray-100 flex items-center justify-center overflow-hidden">
//                 <img
//                   src={
//                     product?.images?.[0]?.url &&
//                     product.images[0].url.trim() !== ""
//                       ? product.images[0].url.startsWith("http")
//                         ? product.images[0].url // Cloudinary (or any external URL)
//                         : `${import.meta.env.VITE_BACKEND_URL}${product.images[0].url}` // Local backend image
//                       : "/images/FutureTour.jpeg" // Fallback image
//                   }
//                   alt={product?.images?.[0]?.altText || product?.name || "Product"}
//                   className="w-full h-full object-contain transform transition-transform duration-500 group-hover:scale-105"
//                 />
//               </div>

//               {/* Product Info */}
//               <div className="p-4">
//                 <h3 className="text-base font-semibold text-gray-800 truncate">
//                   {product.name}
//                 </h3>

//                 {/* Rating */}
//                 <div className="flex gap-1 items-center mt-1">
//                   <p className="text-yellow-500 flex items-center font-medium text-sm">
//                     {product.rating}
//                     <MdOutlineStarRate size={16} />
//                   </p>
//                   <p className="text-gray-500 text-xs">({product.numReviews})</p>
//                 </div>

//                 {/* Price */}
//                 <div className="flex gap-3 items-baseline justify-end mt-3">
//                   <p className="text-green-600 font-semibold text-lg tracking-tight">
//                     ₹{product.discountPrice}
//                   </p>
//                   <p className="text-gray-400 font-medium text-sm line-through">
//                     ₹{product.price}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </Link>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default NewItems;
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MdOutlineStarRate } from "react-icons/md";
import axios from "axios";

const NewItems = () => {
  const [newArrivals, setNewArrivals] = useState([]);

  useEffect(() => {
    const fetchNewArrivals = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/products/new-arrivals`
        );
        setNewArrivals(response.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchNewArrivals();
  }, []);

  return (
    <section className="sm:px-5 md:px-20 my-10 py-5 flex flex-col items-center">
      <div className="container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {newArrivals.map((product) => (
          <Link
            key={product._id}
            to={`/product/${product._id}`}
            className="block"
          >
            <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
              {/* Product Image */}
              <div className="w-full h-56 bg-gray-100 flex items-center justify-center overflow-hidden">
                <img
                  src={
                    product?.images?.[0]?.url &&
                    product.images[0].url.trim() !== ""
                      ? product.images[0].url.startsWith("http")
                        ? product.images[0].url
                        : `${import.meta.env.VITE_BACKEND_URL}${product.images[0].url}`
                      : "/images/FutureTour.jpeg"
                  }
                  alt={product?.images?.[0]?.altText || product?.name || "Product"}
                  className="w-full h-full object-contain transform transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Product Info */}
              <div className="p-4">
                {/* Product Name */}
                <h3 className="text-base font-semibold text-gray-800 truncate">
                  {product.name}
                </h3>

                {/* Rating */}
                <div className="flex gap-1 items-center mt-1">
                  <p className="text-yellow-500 flex items-center font-medium text-sm">
                    {product.rating}
                    <MdOutlineStarRate size={16} />
                  </p>
                  <p className="text-gray-500 text-xs">({product.numReviews})</p>
                </div>

                {/* Price Section */}
                <div className="flex gap-3 items-baseline justify-end mt-3">
                  {product.discountPrice ? (
                    <>
                      {/* Discounted Price */}
                      <p className="text-green-600 font-semibold text-lg tracking-tight">
                        ₹{product.discountPrice}
                      </p>
                      {/* Original Price */}
                      <p className="text-gray-400 font-medium text-sm line-through">
                        ₹{product.price}
                      </p>
                    </>
                  ) : (
                    // If no discount, just show the regular price
                    <p className="text-gray-800 font-semibold text-lg tracking-tight">
                      ₹{product.price}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default NewItems;
