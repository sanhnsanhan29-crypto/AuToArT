// // // // import React from "react";
// // // // import { Link } from "react-router-dom";
// // // // import { MdOutlineStarRate } from "react-icons/md";

// // // // const ProGrid = ({ products, loading, error }) => {
// // // //   if (loading) {
// // // //     return <p>Loading</p>;
// // // //   }

// // // //   if (error) {
// // // //     return <p>Error:{error}</p>;
// // // //   }
// // // //   return (
// // // //     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
// // // //       {products.map((product, index) => {
// // // //         console.log("Product image URL:", product?.images?.[0]?.url);

// // // //         return (
// // // //           <Link key={index} to={`/product/${product._id}`} className="block">
// // // //             <div className="bg-gradient-to-tr h-[390px] from-gray-[#b5b5b5] to-[#1b1b1b] p-4 rounded-lg border sm:border-transparent border-transparent border-b-gray-800">
// // // //               {/* Product Image */}
// // // //               {/* <div className="w-full h-56 mb-4">
// // // //           <img
// // // //             src={
// // // //               product?.images?.[0]?.url &&
// // // //               product.images[0].url.trim() !== ""
// // // //                 ? `${import.meta.env.VITE_BACKEND_URL}${product.images[0].url}`
// // // //                 : "/images/FutureTour.jpeg"
// // // //             }
// // // //             alt={product?.name || "Product"}
// // // //             className="w-full h-full object-contain rounded-lg transform transition-transform duration-300 hover:scale-110"
// // // //           />
// // // //         </div> */}

// // // //               <div className="w-full h-56 mb-4">
// // // //                 <img
// // // //                   src={
// // // //                     product?.images?.[0]?.url &&
// // // //                     product.images[0].url.trim() !== ""
// // // //                       ? product.images[0].url.startsWith("http")
// // // //                         ? product.images[0].url // Cloudinary / external image
// // // //                         : `${import.meta.env.VITE_BACKEND_URL}${
// // // //                             product.images[0].url
// // // //                           }` // Local backend image
// // // //                       : "/images/FutureTour.jpeg" // Fallback image
// // // //                   }
// // // //                   alt={
// // // //                     product?.images?.[0]?.altText || product?.name || "Product"
// // // //                   }
// // // //                   className="w-full h-full object-contain rounded-lg transform transition-transform duration-300 hover:scale-110"
// // // //                 />
// // // //               </div>

// // // //               {/* Product Info */}
// // // //               <h3 className="text-md mb-2 text-gray-300 truncate-2-lines text-left">
// // // //                 {product.name}
// // // //               </h3>

// // // //               {/* Rating + Reviews */}
// // // //               <div className="flex gap-1 items-baseline">
// // // //                 <p className="text-[#16F467] flex items-center text-lg">
// // // //                   {product.rating}
// // // //                   <MdOutlineStarRate size={16} />
// // // //                 </p>
// // // //                 <p className="flex items-center gap-1 text-xs">
// // // //                   ({product.numReviews})
// // // //                 </p>
// // // //               </div>

// // // //               {/* Price Section */}
// // // //               <div className="flex gap-3 items-baseline justify-end">
// // // //                 <p className="text-gray-50 font-medium text-lg tracking-tighter mt-1">
// // // //                   ₹{product.discountPrice}
// // // //                 </p>
// // // //                 <p className="text-gray-400 font-medium text-xs tracking-tighter mt-1 line-through">
// // // //                   ₹{product.price}
// // // //                 </p>
// // // //               </div>
// // // //             </div>
// // // //           </Link>
// // // //         );
// // // //       })}
// // // //     </div>
// // // //   );
// // // // };

// // // // export default ProGrid;


// // // import React from "react";
// // // import { Link } from "react-router-dom";
// // // import { MdOutlineStarRate } from "react-icons/md";

// // // const ProGrid = ({ products, loading, error }) => {
// // //   if (loading) return <p className="text-center text-gray-500">Loading...</p>;
// // //   if (error) return <p className="text-center text-red-500">Error: {error}</p>;

// // //   return (
// // //     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
// // //       {products.map((product, index) => {
// // //         const imgUrl =
// // //           product?.images?.[0]?.url && product.images[0].url.trim() !== ""
// // //             ? product.images[0].url.startsWith("http")
// // //               ? product.images[0].url
// // //               : `${import.meta.env.VITE_BACKEND_URL}${product.images[0].url}`
// // //             : "/images/FutureTour.jpeg";

// // //         return (
// // //           <Link
// // //             key={index}
// // //             to={`/product/${product._id}`}
// // //             className="group block"
// // //           >
// // //             <div className="relative bg-white p-4 rounded-2xl shadow-sm hover:shadow-xl border border-gray-200 transition duration-300 hover:-translate-y-2">
// // //               {/* Product Image */}
// // //               <div className="w-full h-52 mb-4 relative overflow-hidden rounded-xl bg-gradient-to-tr from-blue-50 to-blue-100 flex items-center justify-center">
// // //                 <img
// // //                   src={imgUrl}
// // //                   alt={product?.images?.[0]?.altText || product?.name}
// // //                   className="w-full h-full object-contain transform transition-transform duration-300 group-hover:scale-110"
// // //                 />

// // //                 {/* Discount Badge */}
// // //                 {product.discountPrice && (
// // //                   <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded-lg shadow-md animate-bounce">
// // //                     -
// // //                     {Math.round(
// // //                       ((product.price - product.discountPrice) /
// // //                         product.price) *
// // //                         100
// // //                     )}
// // //                     %
// // //                   </span>
// // //                 )}
// // //               </div>

// // //               {/* Product Name */}
// // //               <h3 className="text-sm text-gray-800 font-semibold truncate text-left group-hover:text-blue-600">
// // //                 {product.name}
// // //               </h3>

// // //               {/* Rating */}
// // //               <div className="flex items-center gap-1 mt-1">
// // //                 <span className="text-blue-600 flex items-center text-sm font-medium">
// // //                   {product.rating} <MdOutlineStarRate size={14} />
// // //                 </span>
// // //                 <span className="text-gray-500 text-xs">
// // //                   ({product.numReviews})
// // //                 </span>
// // //               </div>

// // //               {/* Price */}
// // //               <div className="mt-3 flex items-baseline justify-between">
// // //                 {product.discountPrice ? (
// // //                   <>
// // //                     <span className="bg-blue-500 text-white px-3 py-1 rounded-lg text-sm font-semibold shadow-md">
// // //                       ₹{product.discountPrice}
// // //                     </span>
// // //                     <span className="text-gray-400 text-xs line-through">
// // //                       ₹{product.price}
// // //                     </span>
// // //                   </>
// // //                 ) : (
// // //                   <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-lg text-sm font-semibold shadow-md">
// // //                     ₹{product.price}
// // //                   </span>
// // //                 )}
// // //               </div>
// // //             </div>
// // //           </Link>
// // //         );
// // //       })}
// // //     </div>
// // //   );
// // // };

// // // export default ProGrid;
// // import React from "react";
// // import { Link } from "react-router-dom";
// // import { MdOutlineStarRate } from "react-icons/md";

// // const ProGrid = ({ products, loading, error }) => {
// //   if (loading) return <p>Loading...</p>;
// //   if (error) return <p>Error: {error}</p>;

// //   return (
// //     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
// //       {products.map((product, index) => (
// //         <Link key={index} to={`/product/${product._id}`} className="group">
// //           <div className="bg-gradient-to-tr from-blue-100 to-blue-200 p-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
// //             {/* Product Image */}
// //             <div className="w-full h-56 mb-4 relative overflow-hidden rounded-lg">
// //               <img
// //                 src={product?.images?.[0]?.url || "/images/FutureTour.jpeg"}
// //                 alt={product?.name || "Product"}
// //                 className="w-full h-full object-cover rounded-lg transform transition-transform duration-300 group-hover:scale-110"
// //               />
// //             </div>

// //             {/* Product Info */}
// //             <h3 className="text-md font-semibold mb-2 truncate-2-lines text-gray-800">
// //               {product.name}
// //             </h3>

// //             {/* Rating */}
// //             <div className="flex gap-1 items-center mb-2">
// //               <p className="text-yellow-500 flex items-center font-medium">
// //                 {product.rating}
// //                 <MdOutlineStarRate size={16} />
// //               </p>
// //               <p className="text-gray-500 text-xs">({product.numReviews})</p>
// //             </div>

// //             {/* Price */}
// //             <div className="flex items-baseline gap-2 justify-start">
// //               <span className="text-blue-800 font-bold text-lg bg-blue-100 px-2 py-1 rounded">
// //                 ₹{product.discountPrice}
// //               </span>
// //               {product.discountPrice < product.price && (
// //                 <span className="text-gray-400 text-sm line-through">{product.price}</span>
// //               )}
// //             </div>
// //           </div>
// //         </Link>
// //       ))}
// //     </div>
// //   );
// // };

// // export default ProGrid;
// import React from "react";
// import { Link } from "react-router-dom";
// import { MdOutlineStarRate } from "react-icons/md";

// const ProGrid = ({ products, loading, error }) => {
//   if (loading) {
//     return <p className="text-center text-gray-500 mt-10">Loading...</p>;
//   }

//   if (error) {
//     return <p className="text-center text-red-500 mt-10">Error: {error}</p>;
//   }

//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//       {products.map((product, index) => (
//         <Link key={index} to={`/product/${product._id}`} className="group">
//           <div className="bg-gradient-to-tr from-blue-50 to-blue-100 p-4 rounded-xl border border-blue-200 shadow-md hover:shadow-xl transition-shadow duration-300 relative overflow-hidden">
            
//             {/* Product Image */}
//             <div className="w-full h-56 mb-4 overflow-hidden rounded-lg">
//               <img
//                 src={
//                   product?.images?.[0]?.url
//                     ? product.images[0].url.startsWith("http")
//                       ? product.images[0].url
//                       : `${import.meta.env.VITE_BACKEND_URL}${product.images[0].url}`
//                     : "/images/FutureTour.jpeg"
//                 }
//                 alt={product?.images?.[0]?.altText || product?.name || "Product"}
//                 className="w-full h-full object-cover rounded-lg transform transition-transform duration-500 group-hover:scale-105"
//               />
//             </div>

//             {/* Product Name */}
//             <h3 className="text-md mb-2 text-gray-800 font-semibold truncate-2-lines text-left">
//               {product.name}
//             </h3>

//             {/* Rating + Reviews */}
//             <div className="flex gap-2 items-center mb-2">
//               <p className="text-yellow-500 flex items-center text-sm">
//                 {product.rating}
//                 <MdOutlineStarRate size={16} />
//               </p>
//               <p className="text-gray-500 text-xs">({product.numReviews})</p>
//             </div>

//             {/* Price Section */}
//             <div className="flex gap-3 items-baseline justify-start mt-1">
//               <p className="text-blue-700 font-bold text-lg">
//                 ₹{product.discountPrice}
//               </p>
//               <p className="text-gray-400 font-medium text-sm line-through">
//                 ₹{product.price}
//               </p>
//             </div>

//             {/* Animated Hover Overlay */}
//             <div className="absolute inset-0 bg-blue-50 opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-xl"></div>
//           </div>
//         </Link>
//       ))}
//     </div>
//   );
// };

// export default ProGrid;
import React from "react";
import { Link } from "react-router-dom";
import { MdOutlineStarRate } from "react-icons/md";

const ProGrid = ({ products, loading, error }) => {
  if (loading) {
    return <p className="text-center text-gray-500 mt-10">Loading...</p>;
  }

  if (error) {
    return <p className="text-center text-red-500 mt-10">Error: {error}</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {products.map((product, index) => (
        <Link key={index} to={`/product/${product._id}`} className="group">
          <div className="bg-gradient-to-tr from-blue-50 to-blue-100 p-4 rounded-xl border border-blue-200 shadow-md hover:shadow-xl transition-shadow duration-300 relative overflow-hidden">
            
            {/* Product Image */}
            <div className="w-full h-56 mb-4 overflow-hidden rounded-lg">
              <img
                src={
                  product?.images?.[0]?.url
                    ? product.images[0].url.startsWith("http")
                      ? product.images[0].url
                      : `${import.meta.env.VITE_BACKEND_URL}${product.images[0].url}`
                    : "/images/FutureTour.jpeg"
                }
                alt={product?.images?.[0]?.altText || product?.name || "Product"}
                className="w-full h-full object-cover rounded-lg transform transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* Product Name */}
            <h3 className="text-md mb-2 text-gray-800 font-semibold truncate-2-lines text-left">
              {product.name}
            </h3>

            {/* Rating + Reviews */}
            <div className="flex gap-2 items-center mb-2">
              <p className="text-yellow-500 flex items-center text-sm">
                {product.rating}
                <MdOutlineStarRate size={16} />
              </p>
              <p className="text-gray-500 text-xs">({product.numReviews})</p>
            </div>

            {/* Price Section */}
            <div className="flex justify-between items-center mt-1">
              <p className="text-blue-700 font-bold text-lg">
                ₹
                {product.discountPrice && product.discountPrice < product.price
                  ? product.discountPrice
                  : product.price}
              </p>
              {product.discountPrice && product.discountPrice < product.price && (
                <p className="text-gray-400 font-medium text-sm line-through">
                  ₹{product.price}
                </p>
              )}
            </div>

            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-blue-50 opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-xl"></div>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default ProGrid;
