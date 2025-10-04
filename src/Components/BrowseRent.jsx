// import React from 'react';

// const BrowseRent = () => {
//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50">
//       <p className="text-center text-gray-600 text-lg">
//         Currently empty. Please check back soon!
//       </p>
//     </div>
//   );
// };

// export default BrowseRent;

import React, { useEffect, useState } from 'react';

const BrowseRent = () => {
  const [rentItems, setRentItems] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/rent')
      .then(res => res.json())
      .then(data => setRentItems(data))
      .catch(err => console.error('Error fetching rent items:', err));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Available Items for Rent</h2>
      {rentItems.length === 0 ? (
        <p className="text-center text-gray-600">No items available. Try publishing one!</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {rentItems.map((item, index) => (
            <div key={index} className="bg-white rounded-xl p-5 shadow-md">
              <h3 className="text-xl font-semibold mb-2 text-purple-700">{item.title}</h3>
              <p className="text-sm text-gray-600 mb-2">{item.description}</p>
              <p className="text-sm"><strong>₹{item.price}</strong>/day</p>
              <p className="text-sm text-gray-500">From: {item.fromDate} To: {item.toDate}</p>
              <p className="text-sm text-gray-500">Condition: {item.condition}</p>
              <p className="text-sm text-gray-500">Deposit: ₹{item.deposit}</p>
              <p className="text-sm text-gray-500">Contact: {item.name} ({item.phone})</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BrowseRent;
