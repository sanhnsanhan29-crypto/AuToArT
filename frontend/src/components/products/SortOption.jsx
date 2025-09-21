// import React from 'react'
// import { useSearchParams } from 'react-router-dom'

// const SortOption = () => {
//   const [searchParams,setSearchParams]=useSearchParams()

//   const handleSortChange=(e)=>{
//     const sortBy =e.target.value
//     searchParams.set("sortBy", sortBy)
//     setSearchParams(searchParams)
//   }
   
//   return (
//     <div className=' mb-4 flex items-center justify-end'>
//    <select
//   id="sort"
//   onChange={handleSortChange}
//   value={searchParams.get("sortBy") || ""}
//   className="border border-gray-300 bg-white p-2 text-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
// >
//   <option value="">Default</option>
//   <option value="priceAsc">Price: Low to High</option>
//   <option value="priceDsc">Price: High to Low</option>
//   <option value="popularity">Popularity</option>
// </select>


//     </div>
//   )
// }

// export default SortOption
import React from "react";
import { useSearchParams } from "react-router-dom";

const SortOption = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const handleSortChange = (e) => {
    const sortBy = e.target.value;
    searchParams.set("sortBy", sortBy);
    setSearchParams(searchParams);
  };

  return (
    <div className="mb-4 flex items-center justify-end">
      <select
        id="sort"
        onChange={handleSortChange}
        value={searchParams.get("sortBy") || ""}
        className="border border-gray-300 bg-white p-2 text-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">Default</option>
        <option value="priceAsc">Price: Low to High</option>
        <option value="priceDsc">Price: High to Low</option>
        <option value="popularity">Popularity</option>
      </select>
    </div>
  );
};

export default SortOption;
