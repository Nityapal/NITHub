// import React, { useEffect, useState } from "react";
// import {
//   FaBook,
//   FaGuitar,
//   FaPenFancy,
//   FaBed,
//   FaTshirt,
//   FaShoppingCart,
//   FaCar,
//   FaSearch,
// } from "react-icons/fa";
// import homeBg from "../assets/homebg.jpg";
// import { Link } from "react-router-dom";

// const categories = [
//   {
//     icon: <FaBook size={28} />,
//     title: "Books",
//     desc: "Buy/sell academic and non-academic books.",
//     color: "from-indigo-400 to-blue-500",
//   },
//   {
//     icon: <FaGuitar size={28} />,
//     title: "Instruments",
//     desc: "List or find musical instruments.",
//     color: "from-rose-400 to-pink-500",
//   },
//   {
//     icon: <FaPenFancy size={28} />,
//     title: "Stationery",
//     desc: "Pens, notebooks & supplies for students.",
//     color: "from-orange-400 to-yellow-500",
//   },
//   {
//     icon: <FaBed size={28} />,
//     title: "Hostel Essentials",
//     desc: "Bedding, buckets, lamps, etc.",
//     color: "from-green-400 to-emerald-500",
//   },
//   {
//     icon: <FaTshirt size={28} />,
//     title: "Clothes",
//     desc: "Sell or donate wearable items.",
//     color: "from-purple-400 to-violet-500",
//   },
//   {
//     icon: <FaShoppingCart size={28} />,
//     title: "Others",
//     desc: "Miscellaneous buy/sell items.",
//     color: "from-cyan-400 to-blue-500",
//   },
//   {
//     icon: <FaCar size={28} />,
//     title: "Carpool",
//     desc: "Hop in or offer rides to anywhere.",
//     color: "from-lime-400 to-teal-500",
//   },
//   {
//     icon: <FaSearch size={28} />,
//     title: "Lost & Found",
//     desc: "Report or find lost belongings.",
//     color: "from-yellow-400 to-orange-500",
//   },
// ];

// const Categories = () => {
//   const [items, setItems] = useState([]);

//   useEffect(() => {
//     const fetchItems = async () => {
//       try {
//         const res = await fetch("http://localhost:5000/api/sell");
//         const data = await res.json();
//         setItems(data);
//       } catch (err) {
//         console.error("Failed to fetch items:", err);
//       }
//     };

//     fetchItems();
//   }, []);

//   return (
//     <div id="categories" className="relative w-full min-h-screen overflow-hidden">
//       <div
//         className="fixed inset-0 z-[-1] bg-cover bg-center"
//         style={{ backgroundImage: `url(${homeBg})` }}
//       ></div>

//       <section
//         className="w-full py-28 px-4 bg-white/20 backdrop-blur-md"
//       >
//         <div className="max-w-7xl mx-auto text-center mb-16">
//           <h2 className="text-4xl font-extrabold tracking-tight text-gray-800">
//             Explore Categories
//           </h2>
//           <p className="text-gray-600 mt-2 text-sm">Everything you need, in one place.</p>
//         </div>

//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
//           {/* {categories.map((cat, index) => (
//             <div
//               key={index}
//               className={`relative group transform hover:-translate-y-2 transition-all duration-300
//                 hover:rotate-[-2deg] hover:scale-105 bg-white/40 backdrop-blur-2xl
//                 border border-white/30 rounded-2xl shadow-xl px-6 py-10
//                 flex flex-col items-center justify-center text-center overflow-hidden`}
//             >
//               <div
//                 className={`absolute -inset-1 rounded-3xl blur-xl opacity-50 bg-gradient-to-br ${cat.color} z-0`}
//               ></div>

//               <div className="relative z-10 text-white bg-black/20 p-4 rounded-full mb-4">
//                 {cat.icon}
//               </div>
//               <h3 className="text-lg font-bold text-gray-800 z-10">{cat.title}</h3>
//               <p className="text-gray-700 mt-2 text-sm z-10">{cat.desc}</p>
//             </div>
//           ))} */}
//           {categories.map((cat, index) => (
//             <Link key={index} to={`/category/${cat.title.toLowerCase()}`}>
//               <div className="rounded-2xl p-6 bg-white bg-opacity-20 backdrop-blur-lg shadow-lg hover:scale-105 transition-transform">
//                 <div className="text-4xl mb-2">{cat.icon}</div>
//                 <h2 className="text-xl font-bold">{cat.title}</h2>
//                 <p className="text-sm">{cat.description}</p>
//               </div>
//             </Link>
//           ))}

//         </div>

//         {/* Submitted Items Section */}
//         <div className="max-w-6xl mx-auto mt-16">
//           <h2 className="text-2xl font-bold text-gray-800 mb-6">Submitted Items</h2>
//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//             {items.map((item, idx) => (
//               <div key={idx} className="bg-white rounded-xl shadow-md p-5 border border-gray-200">
//                 <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.title}</h3>
//                 <p className="text-gray-600 mb-1"><strong>Category:</strong> {item.category}</p>
//                 <p className="text-gray-600 mb-1">{item.description}</p>
//                 <p className="text-gray-800 font-semibold mb-2">₹{item.price}</p>
//                 <p className="text-sm text-gray-500">Seller: {item.sellerName} ({item.rollNumber})</p>
//                 <p className="text-sm text-gray-500">Phone: {item.phoneNumber}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Categories;
import React from "react";
import {
  FaBook,
  FaGuitar,
  FaPenFancy,
  FaBed,
  FaTshirt,
  FaShoppingCart,
  FaCar,
  FaSearch,
} from "react-icons/fa";
import homeBg from "../assets/homebg.jpg";
import { Link } from "react-router-dom";

const categories = [
  {
    icon: <FaBook size={28} />,
    title: "Books",
    desc: "Buy/sell academic and non-academic books.",
    color: "from-indigo-400 to-blue-500",
  },
  {
    icon: <FaGuitar size={28} />,
    title: "Instruments",
    desc: "List or find musical instruments.",
    color: "from-rose-400 to-pink-500",
  },
  {
    icon: <FaPenFancy size={28} />,
    title: "Stationery",
    desc: "Pens, notebooks & supplies for students.",
    color: "from-orange-400 to-yellow-500",
  },
  {
    icon: <FaBed size={28} />,
    title: "Hostel Essentials",
    desc: "Bedding, buckets, lamps, etc.",
    color: "from-green-400 to-emerald-500",
  },
  {
    icon: <FaTshirt size={28} />,
    title: "Clothes",
    desc: "Sell or donate wearable items.",
    color: "from-purple-400 to-violet-500",
  },
  {
    icon: <FaShoppingCart size={28} />,
    title: "Food Items",
    desc: "Miscellaneous buy/sell items.",
    color: "from-cyan-400 to-blue-500",
  },
  {
    icon: <FaCar size={28} />,
    title: "Electronics",
    desc: "Hop in or offer rides to anywhere.",
    color: "from-lime-400 to-teal-500",
  },
  {
    icon: <FaSearch size={28} />,
    title: "Others",
    desc: "Report or find lost belongings.",
    color: "from-yellow-400 to-orange-500",
  },
];

const Categories = () => {
  return (
    <div id="categories" className="relative w-full min-h-screen overflow-hidden">
      <div
        className="fixed inset-0 z-[-1] bg-cover bg-center"
        style={{ backgroundImage: `url(${homeBg})` }}
      ></div>

      <section className="w-full py-28 px-4 bg-white/20 backdrop-blur-md">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-extrabold tracking-tight text-gray-800">
            Explore Categories
          </h2>
          <p className="text-gray-600 mt-2 text-sm">Everything you need, in one place.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {categories.map((cat, index) => (
            <Link key={index} to={`/category/${cat.title}`}>
              <div className="rounded-2xl p-6 bg-white bg-opacity-20 backdrop-blur-lg shadow-lg hover:scale-105 transition-transform">
                <div className="text-4xl mb-2">{cat.icon}</div>
                <h2 className="text-xl font-bold">{cat.title}</h2>
                <p className="text-sm">{cat.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Categories;

