import { useEffect, useState } from "react";
import { fetchItems } from "./api";
import ItemList from "./pages/ItemList";
import ItemForm from "./pages/ItemForm";


function App() {
  const [items, setItems] = useState([]);

  // Load from backend + localStorage at start
  useEffect(() => {
    const stored = localStorage.getItem("items");
    if (stored) {
      setItems(JSON.parse(stored));
    }

    load();
  }, []);

  // Save to localStorage on changes
  useEffect(() => {
    localStorage.setItem("items", JSON.stringify(items));
  }, [items]);

  const load = async () => {
    try {
      const data = await fetchItems();
      setItems(data.item);
    } catch (err) {
      console.log("Error loading items");
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Simple create and fetch web app</h1>
      <ItemForm setItems={setItems} />
      <ItemList items={items} />
    </div>
  );
}

export default App;
