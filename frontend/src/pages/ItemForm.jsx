import { useState } from "react";
import { createItem, fetchItems } from "../api";

const ItemForm = ({ setItems }) => {
  const [input, setInput] = useState({ title: "", description: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!input.title || !input.description) return alert("All fields required");

    await createItem(input);

    const data = await fetchItems();
    setItems(data.item);

    setInput({ title: "", description: "" });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-5 rounded-lg shadow mb-6"
    >
      <h2 className="text-xl font-semibold mb-4">Add New Item</h2>

      <input
        type="text"
        className="border p-2 w-full mb-3 rounded"
        placeholder="Title"
        value={input.title}
        onChange={(e) => setInput({ ...input, title: e.target.value })}
      />

      <textarea
        className="border p-2 w-full mb-3 rounded"
        placeholder="Description"
        value={input.description}
        onChange={(e) => setInput({ ...input, description: e.target.value })}
      />

      <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
        Add Item
      </button>
    </form>
  );
};

export default ItemForm;
