const ItemList = ({ items }) => {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Items List</h2>

      {items.length === 0 && (
        <p className="text-gray-500">No items available.</p>
      )}

      {items.map((item) => (
        <div key={item._id} className="bg-gray-100 p-4 rounded shadow-sm">
          <h3 className="text-lg font-bold">{item.title}</h3>
          <p className="text-gray-600">{item.description}</p>
        </div>
      ))}
    </div>
  );
};

export default ItemList;
