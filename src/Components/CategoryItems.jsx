import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const CategoryItems = () => {
  const { categoryName } = useParams(); // e.g., 'books'
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/sell")
      .then((res) => res.json())
      .then((data) => {
        console.log("fetched iutems from backend", data);
        // Filter items that match the category from URL
        const filtered = data.filter(item =>
          item.category?.toLowerCase() === categoryName.toLowerCase()
        );
        console.log("filtered items for category:",categoryName,filtered);
        setItems(filtered);
      });
  }, [categoryName]);

  return (
    <div className="min-h-screen bg-blue-100 py-10 px-4">
      <h2 className="text-3xl font-bold mb-6 text-center">
        {categoryName.charAt(0).toUpperCase() + categoryName.slice(1)} Items
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {items.map((item, idx) => (
          <div key={idx} className="bg-white p-4 rounded-xl shadow-lg">
            <h3 className="text-xl font-bold mb-1">{item.title}</h3>
            <p><span className="font-semibold">Description:</span> {item.description}</p>
            <p><span className="font-semibold">Price:</span> ₹{item.price}</p>
            <p><span className="font-semibold">Seller:</span> {item.sellerName} ({item.rollNumber})</p>
            <p><span className="font-semibold">Phone:</span> {item.phoneNumber}</p>
          </div>
        ))}
        {items.length === 0 && (
          <p className="col-span-full text-center text-gray-500">No items listed in this category.</p>
        )}
      </div>
    </div>
  );
};

export default CategoryItems;
