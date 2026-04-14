import { useState } from "react";
import { createItem } from "../services/api";

export default function CreateItem() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async () => {
    await createItem({ title, description });
    alert("Item creado");
  };

  return (
    <div>
      <h2>Crear Item</h2>
      <input placeholder="Título" onChange={(e) => setTitle(e.target.value)} />
      <textarea placeholder="Descripción" onChange={(e) => setDescription(e.target.value)} />
      <button onClick={handleSubmit}>Guardar</button>
    </div>
  );
}
