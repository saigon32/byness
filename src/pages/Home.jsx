import { useEffect, useState } from "react";
import { getItems } from "../services/api";
import ItemCard from "../components/ItemCard";
import Navbar from "../components/Navbar";

export default function Home() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    getItems().then(setItems);
  }, []);

  return (
    <div>
      <Navbar />
      <h1>Items disponibles</h1>
      {items.map((item) => (
        <ItemCard key={item.id} item={item} />
      ))}
    </div>
  );
}
